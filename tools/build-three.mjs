// グッズガチャ用の小さな three.js（website/goods/gacha/three.js）を作る。
// 使い方：node tools/build-three.mjs [--src <three を入れた node_modules のあるフォルダ>] [--out <出力>]
//   --src を渡さなければ、一時フォルダに npm で three と esbuild を入れて使う。
// pack3d.js で使う three.js の機能を増やしたら、下の ENTRY に足して作り直す（シェーダーの機能なら OFF・ZERO・ROOTS も見る）。
// 描画の計算は元のまま（r160）で、次のものだけを外す。
//   1. 使わない部品（XR・影・モーフ・切り抜き面・キューブマップなど。STUBS）
//   2. いつも定義されないマクロの分岐・コメント・字下げ（シェーダー。OFF・ZERO）と、使わない材質のシェーダー（ROOTS）
//   3. どこからも名前で呼ばれないメソッド
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";

const THREE_VERSION = "0.160.0";
const ESBUILD_VERSION = "0.25.10"; // 公開時の圧縮（.github/workflows/deploy-pages.yml）と同じ
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
const OUT = arg("--out") ?? join(ROOT, "website/goods/gacha/three.js");

const ENTRY = {
  "renderers/WebGLRenderer.js": "WebGLRenderer",
  "extras/PMREMGenerator.js": "PMREMGenerator",
  "scenes/Scene.js": "Scene",
  "cameras/PerspectiveCamera.js": "PerspectiveCamera",
  "objects/Mesh.js": "Mesh",
  "objects/Group.js": "Group",
  "objects/Sprite.js": "Sprite",
  "geometries/BoxGeometry.js": "BoxGeometry",
  "geometries/PlaneGeometry.js": "PlaneGeometry",
  "geometries/CylinderGeometry.js": "CylinderGeometry",
  "core/BufferGeometry.js": "BufferGeometry",
  "core/BufferAttribute.js": "Float32BufferAttribute",
  "materials/MeshBasicMaterial.js": "MeshBasicMaterial",
  "materials/MeshStandardMaterial.js": "MeshStandardMaterial",
  "materials/MeshPhysicalMaterial.js": "MeshPhysicalMaterial",
  "materials/SpriteMaterial.js": "SpriteMaterial",
  "textures/CanvasTexture.js": "CanvasTexture",
  "lights/DirectionalLight.js": "DirectionalLight",
  "lights/PointLight.js": "PointLight",
  "math/Color.js": "Color",
  "math/Vector2.js": "Vector2",
  "math/Vector3.js": "Vector3",
  "math/Quaternion.js": "Quaternion",
  "math/Euler.js": "Euler",
  "math/Plane.js": "Plane",
  "math/Ray.js": "Ray",
  "constants.js": "SRGBColorSpace, ACESFilmicToneMapping, BackSide, DoubleSide, AdditiveBlending",
};

// ---------- 1. 使わない部品の代わり（使わないときの元の動きと同じ値を返すだけ） ----------
const STUBS = {
  "WebXRManager.js": `export class WebXRManager {
    enabled = false; isPresenting = false;
    addEventListener() {} removeEventListener() {} setAnimationLoop() {} dispose() {} getEnvironmentBlendMode() {}
  }`,
  "WebGLShadowMap.js": `export class WebGLShadowMap { enabled = false; autoUpdate = true; needsUpdate = false; type = 1; render() {} }`,
  "WebGLMorphtargets.js": `export function WebGLMorphtargets() { return { update() {} }; }`,
  "WebGLUniformsGroups.js": `export function WebGLUniformsGroups() { return { update() {}, bind() {}, dispose() {} }; }`,
  "WebGLCubeMaps.js": `export function WebGLCubeMaps() { return { get: (t) => t, dispose() {} }; }`,
  "WebGLCubeUVMaps.js": `export function WebGLCubeUVMaps() { return { get: (t) => t, dispose() {} }; }`, // 映り込みは PMREMGenerator で作った CubeUV だけを使う
  "WebGLClipping.js": `export function WebGLClipping() {
    Object.assign(this, { uniform: { value: null, needsUpdate: false }, numPlanes: 0, numIntersection: 0, init: () => false, beginShadows() {}, endShadows() {}, setGlobalState() {}, setState() {} });
  }`,
  // 背景は色だけ（絵やキューブマップの背景は使わない）
  "WebGLBackground.js": `import { Color } from "../../math/Color.js";
  import { getUnlitUniformColorSpace } from "../shaders/UniformsUtils.js";
  const rgb = { r: 0, g: 0, b: 0 };
  export function WebGLBackground(renderer, cubemaps, cubeuvmaps, state, objects, alpha, premultipliedAlpha) {
    const clearColor = new Color(0x000000);
    let clearAlpha = alpha === true ? 0 : 1;
    const setClear = (color, a) => {
      color.getRGB(rgb, getUnlitUniformColorSpace(renderer));
      state.buffers.color.setClear(rgb.r, rgb.g, rgb.b, a, premultipliedAlpha);
    };
    return {
      getClearColor: () => clearColor,
      setClearColor(color, a = 1) { clearColor.set(color); clearAlpha = a; setClear(clearColor, clearAlpha); },
      getClearAlpha: () => clearAlpha,
      setClearAlpha(a) { clearAlpha = a; setClear(clearColor, clearAlpha); },
      render() {
        setClear(clearColor, clearAlpha);
        if (renderer.autoClear) renderer.clear(renderer.autoClearColor, renderer.autoClearDepth, renderer.autoClearStencil);
      },
    };
  }`,
};

// ---------- 2. シェーダー ----------
const ROOTS = ["meshphysical_vert", "meshphysical_frag", "meshbasic_vert", "meshbasic_frag", "sprite_vert", "sprite_frag", "common", "cube_uv_reflection_fragment", "tonemapping_pars_fragment", "colorspace_pars_fragment"]; // 後ろの4つは PMREMGenerator と WebGLProgram が直接使う
const LIB_KEEP = ["basic", "standard", "sprite"]; // ShaderLib に残す材質（physical はファイルの最後で standard から作る）
// ガチャの材質（箔・カード・フック・影・光）で定義されることのないマクロ
const OFF = new Set(`
  USE_INSTANCING USE_INSTANCING_COLOR USE_BATCHING USE_SKINNING USE_MORPHTARGETS USE_MORPHNORMALS USE_MORPHCOLORS MORPHTARGETS_TEXTURE
  USE_TANGENT USE_NORMALMAP USE_NORMALMAP_TANGENTSPACE USE_NORMALMAP_OBJECTSPACE USE_BUMPMAP USE_DISPLACEMENTMAP USE_EMISSIVEMAP USE_AOMAP USE_LIGHTMAP
  USE_ALPHAMAP USE_ALPHATEST USE_ALPHAHASH USE_METALNESSMAP USE_ROUGHNESSMAP USE_SPECULARMAP USE_SPECULAR_COLORMAP USE_SPECULAR_INTENSITYMAP
  USE_CLEARCOATMAP USE_CLEARCOAT_ROUGHNESSMAP USE_CLEARCOAT_NORMALMAP USE_IRIDESCENCEMAP USE_IRIDESCENCE_THICKNESSMAP
  USE_ANISOTROPY USE_ANISOTROPYMAP USE_TRANSMISSION USE_TRANSMISSIONMAP USE_THICKNESSMAP USE_SHEEN USE_SHEEN_COLORMAP USE_SHEEN_ROUGHNESSMAP
  USE_FOG FOG_EXP2 USE_SHADOWMAP USE_LOGDEPTHBUF USE_LOGDEPTHBUF_EXT FLAT_SHADED USE_COLOR USE_COLOR_ALPHA USE_UV1 USE_UV2 USE_UV3 USE_POINTS_UV
  PREMULTIPLIED_ALPHA DITHERING DECODE_VIDEO_TEXTURE USE_GRADIENTMAP USE_MATCAP ENVMAP_TYPE_CUBE ENVMAP_MODE_REFRACTION
`.trim().split(/\s+/));
// いつも0の数
const ZERO = new Set("NUM_CLIPPING_PLANES NUM_RECT_AREA_LIGHTS NUM_HEMI_LIGHTS NUM_SPOT_LIGHTS NUM_SPOT_LIGHT_MAPS NUM_SPOT_LIGHT_COORDS NUM_SPOT_LIGHT_SHADOWS NUM_DIR_LIGHT_SHADOWS NUM_POINT_LIGHT_SHADOWS".split(" "));

// 条件を true・false・null（分からない）で返す。分からない部分があっても、&& と || で決まるなら決める
function evalCond(cond) {
  const tk = cond.match(/defined\s*\(\s*\w+\s*\)|defined\s+\w+|&&|\|\||[()!]|[^()&|!]+/g).map((t) => t.trim()).filter(Boolean);
  let i = 0;
  const unary = () => {
    const t = tk[i++];
    if (t === "!") { const v = unary(); return v === null ? null : !v; }
    if (t === "(") { const v = or(); i++; return v; }
    const def = t.match(/^defined\W+(\w+)/);
    if (def) return OFF.has(def[1]) ? false : null;
    const num = t.match(/^(\w+) > 0$/);
    return num && ZERO.has(num[1]) ? false : null;
  };
  const and = () => { let v = unary(); while (tk[i] === "&&") { i++; const w = unary(); v = v === false || w === false ? false : v && w ? true : null; } return v; };
  const or = () => { let v = and(); while (tk[i] === "||") { i++; const w = and(); v = v || w ? true : v === false && w === false ? false : null; } return v; };
  return or();
}
function pruneGlsl(src) {
  const lines = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").split("\n").map((l) => l.trim()).filter(Boolean);
  const out = [];
  // live：この分岐を残すか。known：#if ごと消せるか（true の枝に当たったら残りは捨てる）。open：#if を書き出したか
  const st = [];
  const live = () => st.every((s) => s.live);
  for (const l of lines) {
    const m = l.match(/^#\s*(ifdef|ifndef|if|elif|else|endif)\b\s*(.*)$/);
    if (!m) { if (live()) out.push(l); continue; }
    const [, d, rest] = m;
    if (d === "ifdef" || d === "ifndef" || d === "if") {
      const outer = live();
      const v = !outer ? null : d === "ifdef" ? (OFF.has(rest) ? false : null) : d === "ifndef" ? (OFF.has(rest) ? true : null) : evalCond(rest);
      st.push({ live: outer && v !== false, outer, taken: v === true, open: outer && v === null });
      if (outer && v === null) out.push(l);
      continue;
    }
    const s = st[st.length - 1];
    if (d === "endif") { if (s.open) out.push("#endif"); st.pop(); continue; }
    if (!s.outer) continue;
    if (s.taken) { s.live = false; continue; }
    const v = d === "else" ? true : evalCond(rest);
    s.live = v !== false;
    if (v === false) continue;
    if (s.open) { out.push(d === "else" || v === true ? "#else" : l); s.taken = v === true; }
    else if (v === true) s.taken = true;
    else { out.push(`#if ${rest}`); s.open = true; }
  }
  if (st.length) throw new Error("#if と #endif の数が合いません");
  return out.join("\n");
}
const isGlsl = (path) => path.endsWith(".glsl.js");
// 1つの .glsl.js の `…` をすべて縮める
const glslModule = (s) => s.replace(/`([^`]*)`/g, (_, g) => `\`\n${pruneGlsl(g)}\n\``);

// ---------- 3. 呼ばれないメソッド ----------
const DROP = new Set(["toJSON", "raycast"]); // 互いに呼び合うだけで、ガチャでは使わないもの（書き出し・当たり判定）
// クラスのメソッド（字下げ1つ）と、WebGLRenderer などの this.名前 = function（字下げ2つか1つ）
const METHOD = /\n\t(?:static )?(\w+)\([^\n]*\) \{\n[\s\S]*?\n\t\}(?=\n)/g;
const ASSIGNED = /\n(\t{1,2})this\.(\w+) = function \([^\n]*\) \{\n[\s\S]*?\n\1\};(?=\n)/g;
function dropUnused(files, extra) {
  for (let again = true; again; ) {
    again = false;
    const used = new Set([extra, ...files.values()].flatMap((s) => [...s.replace(ASSIGNED, (m) => m.replace(/this\.\w+/, "")).matchAll(/(?:\.|\?\.|['"])(\w+)\b/g)].map((m) => m[1])));
    for (const [path, s] of files) {
      const cut = (m, name) => (name === "constructor" || (used.has(name) && !DROP.has(name)) ? m : "");
      const t = s.replace(METHOD, cut).replace(ASSIGNED, (m, _, name) => cut(m, name));
      if (t !== s) { files.set(path, t); again = true; }
    }
  }
}

// ---------- 作る ----------
let src = arg("--src"), tmp = null, esbuild = null;
if (!src) {
  src = tmp = mkdtempSync(join(tmpdir(), "sm27-three-"));
  execSync(`npm install --prefix "${tmp}" --no-audit --no-fund three@${THREE_VERSION} esbuild@${ESBUILD_VERSION}`, { stdio: "inherit" });
}
try {
  const mods = join(src, "node_modules");
  if (JSON.parse(readFileSync(join(mods, "three/package.json"), "utf8")).version !== THREE_VERSION) throw new Error(`three@${THREE_VERSION} が要ります`);
  esbuild = createRequire(join(mods, "esbuild/package.json"))("esbuild");
  const entry = Object.entries(ENTRY).map(([f, n]) => `export { ${n} } from "three/src/${f}";`).join("\n");

  // 材質に要るシェーダーの部品だけを残す（#include をたどる）
  const chunkSrc = readFileSync(join(mods, "three/src/renderers/shaders/ShaderChunk.js"), "utf8");
  const chunkFile = new Map([...chunkSrc.matchAll(/import (\w+) from '\.\/(.+?)'|import \* as (\w+) from '\.\/(.+?)'/g)].map((m) => [m[1] ?? m[3], m[2] ?? m[4]]));
  const chunkOf = new Map([...chunkSrc.matchAll(/^\t(\w+): (\w+)(?:\.(\w+))?,?$/gm)].map((m) => [m[1], { ns: m[2], part: m[3] }]));
  const need = new Set();
  const visit = (name) => {
    if (need.has(name)) return;
    need.add(name);
    const c = chunkOf.get(name);
    if (!c) throw new Error(`シェーダーの部品がありません：${name}`);
    const text = readFileSync(join(mods, "three/src/renderers/shaders", chunkFile.get(c.ns)), "utf8");
    const part = c.part ? text.match(new RegExp(`export const ${c.part} = /\\* glsl \\*/\`([^\`]*)\``))[1] : text.match(/`([^`]*)`/)[1];
    for (const m of pruneGlsl(part).matchAll(/#include +<([\w\d./]+)>/g)) visit(m[1]);
  };
  ROOTS.forEach(visit);
  const names = [...need];
  const chunks = [...new Set(names.map((n) => chunkOf.get(n).ns))].map((ns) => `import ${names.some((n) => chunkOf.get(n).ns === ns && chunkOf.get(n).part) ? "* as " : ""}${ns} from './${chunkFile.get(ns)}';`).join("\n");
  const chunkMod = `${chunks}\nexport const ShaderChunk = {\n${names.map((n) => `\t${n}: ${chunkOf.get(n).ns}${chunkOf.get(n).part ? `.${chunkOf.get(n).part}` : ""},`).join("\n")}\n};`;

  const load = (path) => {
    const s = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
    const name = basename(path);
    if (STUBS[name]) return STUBS[name];
    if (name === "ShaderChunk.js") return chunkMod;
    if (name === "ShaderLib.js") return s.replace(/\n\t(\w+): \{\n[\s\S]*?\n\t\}(,?)(?=\n)/g, (m, k) => (LIB_KEEP.includes(k) ? m : ""));
    if (name === "lights_fragment_begin.glsl.js") {
      // 光の強さが0の点光源（棚の間と、高レア以外の切る前）は、足しても0なので計算しない
      const t = s.replace(/(getPointLightInfo\([\s\S]*?)(RE_Direct\([^;]*;)/, "$1if ( directLight.visible ) { $2 }");
      if (t === s) throw new Error("点光源の計算が見つかりません");
      return glslModule(t);
    }
    if (isGlsl(path)) return glslModule(s);
    if (name === "PMREMGenerator.js") return s.replace(/(\/\* glsl \*\/)`([^`]*)`/g, (_, c, g) => `${c}\`\n${g.includes("${") ? g : pruneGlsl(g)}\n\``);
    return s;
  };
  const files = new Map();
  const options = (onLoad) => ({
    stdin: { contents: entry, resolveDir: src, sourcefile: "entry.js" },
    bundle: true,
    write: false,
    metafile: true,
    minify: true,
    charset: "utf8",
    target: "es2020",
    format: "iife",
    globalName: "THREE",
    drop: ["console"],
    legalComments: "none",
    logLevel: "warning",
    plugins: [{ name: "slim", setup: (b) => b.onLoad({ filter: /three[\\/]src[\\/].*\.js$/ }, ({ path }) => ({ contents: onLoad(path), loader: "js" })) }],
  });
  // 1回目：入るファイルを調べる。2回目：呼ばれないメソッドを外して作る
  const key = (p) => p.split(/[\\/]/).slice(-2).join("/");
  const loaded = new Map(); // "フォルダ/ファイル" → 縮めた中身
  const first = await esbuild.build(options((p) => { loaded.set(key(p), load(p)); return loaded.get(key(p)); }));
  for (const [k, v] of Object.entries(Object.values(first.metafile.outputs)[0].inputs)) if (v.bytesInOutput && loaded.has(key(k)) && !isGlsl(k)) files.set(key(k), loaded.get(key(k)));
  dropUnused(files, readFileSync(join(ROOT, "website/goods/gacha/pack3d.js"), "utf8"));
  const res = await esbuild.build(options((p) => files.get(key(p)) ?? loaded.get(key(p))));

  const license = readFileSync(join(mods, "three/LICENSE"), "utf8").trim();
  const head = `/*!\nthree.js r160 (https://threejs.org/)：グッズガチャで使う部品だけにしたもの。手で直さず tools/build-three.mjs で作り直す\n\n${license}\n*/\n`;
  const code = head + res.outputFiles[0].text;
  writeFileSync(OUT, code);
  console.log(`build-three: ${OUT}（${Buffer.byteLength(code)}バイト、brotli ${brotliCompressSync(code).length}バイト）`);
} finally {
  await esbuild?.stop(); // 止めないと、Windows で一時フォルダを消せない
  if (tmp) rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
