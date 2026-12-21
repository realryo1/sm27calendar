// グッズガチャのパックの3Dモデル（three.js r160。cdnjs から SRI 付きで、ガチャを開いてから読む）。gacha.js が使う。
//   show(kind, name, count) … パックを count 個並べ、選んだ番号を返す（1個なら選ばずに切る場面へ）
//   cut({ color, n, high, deck, onCut, onBeam }) … 指・マウスで線を引いて切らせ、袋が上下に飛んで、中のカードの束が残るまで待つ。
//     パックは、中の束が deck()（{ rect：束の一番上のカードの画面の位置 }）に
//     重なる位置に置く（束は袋が飛んでも動かない）。そこから先は gacha.js が同じ位置に置いたカード（HTML）を使う
//   stop() … 片付ける（待っている show・cut は null で終わる）
//   cardBack() … カードの裏の絵（canvas。gacha.js の HTML のカードの裏にも使う）
// パックは枕形（表と裏の曲面を左右の縁で閉じ、上下はギザギザの圧着）。切り口は引いた線そのもので、
// 本体と封は同じ形をシェーダーで線の下・上に切り分けて描く（cutY：左端〜右端を32等分した線の高さ）。
(() => {
  const SRC = "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js";
  const SRI = "sha512-vnmn/Qqn6aG0POAc9mIGzjq0IybrvxJXYDafNvp9JSnDGxeF3pbkSqLvf+YGd5ku63pT7sa/jxHn7/d0mU8+tA==";
  // パッケージ版（file://）は同梱のもの（tools/build-package.mjs が assets/vendor/ に入れる）を先に試す
  const VENDOR = "../../assets/vendor/three.min.js";

  const loadScript = (url, sri) =>
    new Promise((ok, ng) => {
      const s = document.createElement("script");
      s.src = url;
      if (sri) Object.assign(s, { integrity: sri, crossOrigin: "anonymous" });
      s.onload = ok;
      s.onerror = () => { s.remove(); ng(new Error(url)); };
      document.head.append(s);
    });
  const loadThree = () =>
    window.THREE ? Promise.resolve()
    : location.protocol === "file:" ? loadScript(VENDOR).catch(() => loadScript(SRC, SRI))
    : loadScript(SRC, SRI);

  // パックの色（入口の .pack--* と同じ）
  const THEMES = {
    1: ["#9185DE", "#c79be6", "#e9a1eb"],
    10: ["#4F458F", "#9185DE", "#DD67E2"],
    budget: ["#736B32", "#D9CA5E", "#f3e9a6", "#D9CA5E"],
  };
  const W = 1, H = 1.5, T = 0.07; // パックの幅・高さ・ふくらみ
  const CRIMP = 0.07; // 上下の圧着の幅（高さに対する割合）
  const RIDGES = 32; // 圧着の凹凸（トタン屋根のような、縦に走る山）の数
  const TEETH = 20, TOOTH = 0.025; // 上下の縁のギザギザの山の数と深さ（シェーダーで縁を歯の形に切り抜く）
  const CUT_MIN = 0.55, CUT_MAX = 0.93; // 切れる高さ（下から）
  const GUIDE_V = 0.82; // 切る線の目安

  const CW = 0.78, CH = CW * 1.4, CR = CW * 0.06; // カードの幅・高さ（5:7）・角の丸み（gacha.css の .card と同じ割合）
  const CARD_Y = -0.034; // パックの中のカードの中心の高さ（下の圧着にかからず、上は切る線の目安より少し上まで）

  // カードの裏（2D の canvas。3Dの束と HTML のカードで同じ絵にする）
  let backCanvas = null;
  const cardBack = () => {
    if (backCanvas) return backCanvas;
    const c = (backCanvas = document.createElement("canvas"));
    const w = (c.width = 500), h = (c.height = 700);
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#2a2160"); g.addColorStop(0.45, "#4F458F"); g.addColorStop(0.8, "#9185DE"); g.addColorStop(1, "#DD67E2");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    // 中央のにじみと、斜めの細い光
    const rg = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.6);
    rg.addColorStop(0, "rgb(255 255 255 / .35)"); rg.addColorStop(1, "rgb(255 255 255 / 0)");
    x.fillStyle = rg;
    x.fillRect(0, 0, w, h);
    x.save();
    x.rotate(-0.5);
    x.fillStyle = "rgb(255 255 255 / .06)";
    for (let i = -h; i < w + h; i += 26) x.fillRect(i, -h, 9, h * 3);
    x.restore();
    // 枠（角の丸い二重線）
    const rr = (inset, r) => { x.beginPath(); x.roundRect(inset, inset, w - inset * 2, h - inset * 2, r); };
    x.strokeStyle = "rgb(255 255 255 / .85)";
    x.lineWidth = 7;
    rr(20, 18); x.stroke();
    x.lineWidth = 2;
    rr(34, 10); x.stroke();
    // 雪の結晶の紋章
    x.lineCap = "round";
    x.strokeStyle = "#fff";
    x.lineWidth = 9;
    x.shadowColor = "rgb(255 200 255 / .9)";
    x.shadowBlur = 24;
    flake(x, w / 2, h / 2, 108);
    x.lineWidth = 4;
    x.beginPath(); x.arc(w / 2, h / 2, 150, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 2;
    x.beginPath(); x.arc(w / 2, h / 2, 166, 0, Math.PI * 2); x.stroke();
    // 文字
    x.shadowBlur = 10;
    x.shadowColor = "rgb(40 20 80 / .6)";
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.font = '38px "Dela Gothic One", sans-serif';
    x.fillText("GOODS GACHA", w / 2, 96);
    x.font = '24px "Dela Gothic One", sans-serif';
    x.fillText("SNOW MIKU 2027", w / 2, h - 92);
    return c;
  };
  function flake(x, cx, cy, r) {
    x.save();
    x.translate(cx, cy);
    for (let k = 0; k < 6; k++) {
      x.rotate(Math.PI / 3);
      x.beginPath();
      x.moveTo(0, 0); x.lineTo(0, -r);
      x.moveTo(0, -r * 0.55); x.lineTo(r * 0.22, -r * 0.75);
      x.moveTo(0, -r * 0.55); x.lineTo(-r * 0.22, -r * 0.75);
      x.stroke();
    }
    x.restore();
  }

  let created = null;
  window.GACHA_3D = { create: () => (created ||= create().catch(() => null)), cardBack };

  async function create() {
    await loadThree();
    const THREE = window.THREE;
    const canvas = document.getElementById("pack3d");
    const trail = document.getElementById("trail");
    const tctx = trail.getContext("2d");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return null; // WebGL が使えない
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 0, 8);

    // 映り込み（箔に映る光）。明るい板を周りに置いた部屋を PMREM にする
    const pmrem = new THREE.PMREMGenerator(renderer);
    {
      const env = new THREE.Scene();
      env.add(new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), new THREE.MeshBasicMaterial({ color: 0x1a1533, side: THREE.BackSide })));
      const panel = (color, k, pos, size) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
        m.position.set(...pos);
        m.lookAt(0, 0, 0);
        env.add(m);
      };
      panel(0xffffff, 4, [0, 5, 2], [7, 2]);
      panel(0xff9bf0, 3, [-5, 0.5, 1.5], [2, 6]);
      panel(0x8edbe6, 3, [5, 0.5, 1.5], [2, 6]);
      panel(0xbfb5ff, 2, [0, -2, -5], [8, 3]);
      panel(0xffffff, 2.5, [0, -0.5, 5.5], [4, 1.2]);
      scene.environment = pmrem.fromScene(env, 0.03).texture;
    }
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2, 3, 5);
    scene.add(key);
    const aura = new THREE.PointLight(0xffffff, 0, 5, 1.5); // 高レアのときパックの後ろからにじむ光・開けたときの光
    aura.position.set(0, 0, -0.6);
    scene.add(aura);

    // ---------- 形 ----------
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const pillow = (() => {
      const SX = 192, SY = 72; // 横は圧着の凹凸が出るだけ細かく
      const pos = [], uv = [], idx = [];
      const groups = [];
      for (const side of [1, -1]) {
        const base = pos.length / 3, start = idx.length;
        for (let j = 0; j <= SY; j++) {
          for (let i = 0; i <= SX; i++) {
            const u = i / SX, v = j / SY;
            const eu = Math.pow(Math.sin(Math.PI * u), 0.35);
            const ev = smooth(CRIMP, CRIMP + 0.13, v) * smooth(CRIMP, CRIMP + 0.13, 1 - v);
            // 圧着：表と裏が貼り合わさった所に、奥行き方向の波（トタン屋根のように縦に走る山）。表と裏で同じ向きにうねる
            const seal = 1 - smooth(CRIMP - 0.012, CRIMP + 0.008, Math.min(v, 1 - v));
            const wave = 0.007 * Math.sin(u * Math.PI * 2 * RIDGES) * seal;
            const z = (T * eu * ev + 0.0015) * side + wave;
            pos.push((u - 0.5) * W, (v - 0.5) * H, z);
            uv.push(side > 0 ? u : 1 - u, v);
          }
        }
        for (let j = 0; j < SY; j++) {
          for (let i = 0; i < SX; i++) {
            const a = base + j * (SX + 1) + i, b = a + 1, c = a + SX + 1, d = c + 1;
            if (side > 0) idx.push(a, b, d, a, d, c);
            else idx.push(a, d, b, a, c, d);
          }
        }
        groups.push([start, idx.length - start]);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      groups.forEach(([s, c], m) => g.addGroup(s, c, m));
      g.computeVertexNormals();
      return g;
    })();

    // ---------- 絵（canvas に描いて貼る） ----------
    const fontReady = Promise.race([document.fonts?.load('100px "Dela Gothic One"').catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
    const texCache = new Map();
    const fitText = (x, text, maxW, size, y) => {
      x.font = `${size}px "Dela Gothic One", sans-serif`;
      const w = x.measureText(text).width;
      if (w > maxW) x.font = `${Math.floor((size * maxW) / w)}px "Dela Gothic One", sans-serif`;
      x.fillText(text, 256, y);
    };
    const art = (kind, name, back) => {
      const key = `${kind}|${name}|${back}`;
      if (texCache.has(key)) return texCache.get(key);
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 768;
      const x = c.getContext("2d");
      const g = x.createLinearGradient(0, 0, 512, 768);
      const stops = THEMES[kind] || THEMES[1];
      stops.forEach((col, i) => g.addColorStop(i / (stops.length - 1), col));
      x.fillStyle = g;
      x.fillRect(0, 0, 512, 768);
      // 斜めの光の帯
      x.save();
      x.translate(256, 384);
      x.rotate(-0.55);
      for (let i = 0; i < 6; i++) {
        x.fillStyle = `rgb(255 255 255 / ${0.06 + (i % 3) * 0.05})`;
        x.fillRect(-700 + i * 230, -900, 30 + (i % 3) * 30, 1800);
      }
      x.restore();
      // 雪の結晶
      x.strokeStyle = "rgb(255 255 255 / .45)";
      x.lineWidth = 3;
      x.lineCap = "round";
      [[80, 150, 34], [430, 120, 22], [440, 560, 40], [70, 600, 26], [300, 690, 18], [180, 300, 14], [400, 330, 16]].forEach(([cx, cy, r]) => flake(x, cx, cy, back ? r * 1.2 : r));
      // 上下の圧着
      const band = CRIMP * 768;
      x.fillStyle = "rgb(255 255 255 / .28)";
      for (let i = 0; i < 512; i += 512 / RIDGES) { x.fillRect(i, 0, 256 / RIDGES, band); x.fillRect(i, 768 - band, 256 / RIDGES, band); } // 凹凸の山と同じ数の筋
      x.fillStyle = "rgb(255 255 255 / .5)";
      x.fillRect(0, band - 3, 512, 3);
      x.fillRect(0, 768 - band, 512, 3);
      // 文字
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillStyle = "#fff";
      x.shadowColor = "rgb(40 20 80 / .45)";
      x.shadowBlur = 14;
      if (!back) {
        fitText(x, "GOODS GACHA", 380, 44, 190);
        // 中央の輪
        x.save();
        x.shadowBlur = 0;
        x.strokeStyle = "rgb(255 255 255 / .8)";
        x.lineWidth = 5;
        x.beginPath();
        x.arc(256, 410, 150, 0, Math.PI * 2);
        x.stroke();
        x.lineWidth = 2;
        x.beginPath();
        x.arc(256, 410, 136, 0, Math.PI * 2);
        x.stroke();
        x.restore();
        fitText(x, name, 250, 110, 415);
        x.font = '26px "Dela Gothic One", sans-serif';
        x.fillText("SNOW MIKU 2027", 256, 625);
      } else {
        fitText(x, "SM27", 300, 120, 360);
        x.font = '22px sans-serif';
        x.fillText("UNOFFICIAL FAN-MADE", 256, 460);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texCache.set(key, t);
      return t;
    };
    // カード：角の丸い薄い板（表・裏は同じ裏の絵。表は HTML のカードに引き継いでから見せる）
    const cardGeo = (() => {
      const sh = new THREE.Shape();
      const x0 = -CW / 2, y0 = -CH / 2;
      sh.moveTo(x0 + CR, y0);
      sh.lineTo(-x0 - CR, y0); sh.quadraticCurveTo(-x0, y0, -x0, y0 + CR);
      sh.lineTo(-x0, -y0 - CR); sh.quadraticCurveTo(-x0, -y0, -x0 - CR, -y0);
      sh.lineTo(x0 + CR, -y0); sh.quadraticCurveTo(x0, -y0, x0, -y0 - CR);
      sh.lineTo(x0, y0 + CR); sh.quadraticCurveTo(x0, y0, x0 + CR, y0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false, curveSegments: 8 });
      g.translate(0, 0, -0.002);
      const p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / CW + 0.5, p.getY(i) / CH + 0.5);
      g.computeVertexNormals();
      return g;
    })();

    // ---------- 材質（箔。切り口の線で描く・描かないを分ける） ----------
    const packMat = (map, U) => {
      const m = new THREE.MeshPhysicalMaterial({
        map,
        metalness: 0.35,
        roughness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        iridescence: 0.8,
        iridescenceIOR: 1.5,
        side: THREE.DoubleSide,
        transparent: true,
      });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vPackP;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPackP = position.xy;");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vPackP;\nuniform float cutY[33];\nuniform float cutSide;\nuniform float cutGlow;\nuniform vec2 packSize;")
          .replace(
            "#include <clipping_planes_fragment>",
            `#include <clipping_planes_fragment>
            float packPy = vPackP.y / packSize.y + 0.5;
            float packFu = clamp(vPackP.x / packSize.x + 0.5, 0.0, 1.0) * 32.0;
            int packI0 = int(floor(packFu));
            int packI1 = min(packI0 + 1, 32);
            float packCy = mix(cutY[packI0], cutY[packI1], fract(packFu));
            if (cutSide != 0.0 && (packPy - packCy) * cutSide > 0.0) discard;
            float packTooth = ${(TOOTH / H).toFixed(4)} * abs(fract((vPackP.x / packSize.x + 0.5) * ${TEETH}.0) * 2.0 - 1.0);
            if (packPy < packTooth || packPy > 1.0 - packTooth) discard;`
          )
          .replace("#include <map_fragment>", "#include <map_fragment>\nif (!gl_FrontFacing) diffuseColor.rgb = vec3(0.9, 0.9, 0.95);")
          .replace(
            "#include <emissivemap_fragment>",
            "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.85, 1.0) * cutGlow * 4.0 * smoothstep(0.025, 0.0, abs(packPy - packCy));"
          );
      };
      m.customProgramCacheKey = () => "sm27-pack";
      return m;
    };

    // ---------- パック ----------
    let packs = [];
    const makePack = (kind, name) => {
      const cutY = { value: new Float32Array(33).fill(2) };
      const packSize = { value: new THREE.Vector2(W, H) };
      const cutGlow = { value: 0 };
      const Ub = { cutY, packSize, cutGlow, cutSide: { value: 0 } };
      const Ut = { cutY, packSize, cutGlow, cutSide: { value: -1 } };
      const front = art(kind, name, false), back = art(kind, name, true);
      const bodyMats = [packMat(front, Ub), packMat(back, Ub)];
      const topMats = [packMat(front, Ut), packMat(back, Ut)];
      const group = new THREE.Group();
      const body = new THREE.Mesh(pillow, bodyMats);
      const top = new THREE.Mesh(pillow, topMats);
      top.visible = false;
      group.add(body, top);
      scene.add(group);
      return {
        group, body, top, Ub, Ut, mats: [...bodyMats, ...topMats],
        pos: new THREE.Vector3(0, -6, 0), rot: new THREE.Vector3(), scale: 1, hover: 0, gone: false,
      };
    };
    const disposePack = (p) => {
      scene.remove(p.group);
      p.mats.forEach((m) => m.dispose());
      p.cards?.forEach((c) => { c.removeFromParent(); c.material[0].dispose(); });
    };

    // ---------- 画面の大きさ・カメラ ----------
    let view = { w: 4, h: 3 }; // いま画面に収めたい範囲（ワールドの大きさ）
    const fit = () => {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dpr = Math.min(devicePixelRatio, 2);
      trail.width = w * dpr;
      trail.height = h * dpr;
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const camDist = () => {
      const t = Math.tan((camera.fov * Math.PI) / 360);
      return Math.max(view.h / 2 / t, view.w / 2 / (t * camera.aspect));
    };
    new ResizeObserver(() => { if (active) { fit(); layout(); } }).observe(canvas);

    // ---------- 並べ方 ----------
    let phase = "idle"; // "pick" | "cut" | "out"
    let chosen = null;
    const portrait = () => camera.aspect < 0.9;
    const layout = () => {
      if (phase === "pick") {
        const n = packs.length;
        if (portrait() && n > 3) {
          // 縦長の画面は2段（上3つ・下2つ）
          const top = Math.ceil(n / 2);
          packs.forEach((p, i) => {
            const r = i < top ? 0 : 1, k = r ? i - top : i, cnt = r ? n - top : top;
            p.pos.set((k - (cnt - 1) / 2) * 1.12, r ? -0.88 : 0.88, 0);
            p.rot.set(0, (k - (cnt - 1) / 2) * -0.12, 0);
          });
          view = { w: top * 1.12 + 0.2, h: 2 * 1.76 + 0.1 };
        } else {
          packs.forEach((p, i) => {
            const a = i - (n - 1) / 2;
            p.pos.set(a * 1.12, 0, -a * a * 0.12);
            p.rot.set(0, a * -0.14, a * -0.03);
          });
          view = { w: n * 1.12 + 0.3, h: H * 1.35 };
        }
      } else if (phase === "cut" && chosen) {
        // 中の束が HTML の束の位置・大きさに重なるところへ（カメラは選んだときの位置で止める）
        const f = fitDeck();
        if (f) chosen.pos.copy(f.center).y -= CARD_Y;
        else chosen.pos.set(0, 0, camera.position.z - camDist());
        chosen.rot.set(0, 0, 0);
      }
    };
    // deck() の位置にカードが見える、ワールドの位置（center）
    let deckOf = null;
    const fitDeck = () => {
      const d = deckOf?.();
      if (!d?.rect?.width) return null;
      camera.updateMatrixWorld();
      const r0 = canvas.getBoundingClientRect();
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      const dist = (CW * r0.width) / (d.rect.width * 2 * tan * camera.aspect); // カードの幅が rect の幅に見える距離
      ray.setFromCamera(ndc.set(((d.rect.left + d.rect.width / 2 - r0.left) / r0.width) * 2 - 1, -((d.rect.top + d.rect.height / 2 - r0.top) / r0.height) * 2 + 1), camera);
      const center = ray.ray.origin.clone().addScaledVector(ray.ray.direction, dist / -ray.ray.direction.z);
      return { center };
    };
    // 中のカードの束（パックの中でまっすぐ重ねる。cards[0] が一番上）
    let cardTex = null;
    const fillCards = (p, n) => {
      cardTex ||= Object.assign(new THREE.CanvasTexture(cardBack()), { colorSpace: THREE.SRGBColorSpace, anisotropy: renderer.capabilities.getMaxAnisotropy() });
      // 束は奥行きを書かずに袋より先に描く（下のカードから）。袋のふくらみの薄い所（縁・圧着の近く）でカードの角が
      // 袋の面より手前に出ても、袋が重なる所は必ず袋が上に描かれ、突き抜けて見えない
      const edge = new THREE.MeshStandardMaterial({ color: 0xf4f0ff, roughness: 0.5, depthWrite: false });
      p.cards = Array.from({ length: Math.min(n, 4) }, (_, i) => {
        // 照明・トーンマップを掛けない（引き継ぐ HTML のカードの裏と同じ色に見せる）
        const face = new THREE.MeshBasicMaterial({ map: cardTex, toneMapped: false, depthWrite: false });
        const c = new THREE.Mesh(cardGeo, [face, edge]);
        c.renderOrder = -10 - i;
        c.position.set(0, CARD_Y, 0.006 - i * 0.004);
        p.group.add(c);
        return c;
      });
    };

    // ---------- 指・マウス ----------
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const pointer = { x: 0, y: 0, in: false };
    const toNdc = (e) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      return ndc;
    };
    const hit = (e) => {
      ray.setFromCamera(toNdc(e), camera);
      const hits = ray.intersectObjects(packs.filter((p) => !p.gone).map((p) => p.body), false);
      return hits.length ? packs.find((p) => p.body === hits[0].object) : null;
    };
    // 画面の点を、パックの面（ローカルの z=0）の上の (u, v) に
    const toUv = (p, cx, cy) => {
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
      const n = new THREE.Vector3(0, 0, 1).applyQuaternion(p.group.getWorldQuaternion(new THREE.Quaternion()));
      const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, p.group.getWorldPosition(new THREE.Vector3()));
      const at = ray.ray.intersectPlane(plane, new THREE.Vector3());
      if (!at) return null;
      p.group.worldToLocal(at);
      return [at.x / (W * p.group.scale.x) + 0.5, at.y / (H * p.group.scale.y) + 0.5];
    };
    const toScreen = (p, u, v) => {
      const w = p.group.localToWorld(new THREE.Vector3((u - 0.5) * W, (v - 0.5) * H, T)).project(camera);
      return [((w.x + 1) / 2) * canvas.clientWidth, ((1 - w.y) / 2) * canvas.clientHeight];
    };

    let stroke = null; // 引いている線（画面の点）
    let fading = []; // 消えていく線
    let waitPick = null, waitCut = null;
    let down = null;
    canvas.addEventListener("pointerdown", (e) => {
      down = { x: e.clientX, y: e.clientY };
      if (phase === "cut" && waitCut) {
        stroke = [[e.clientX, e.clientY, performance.now()]];
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointer.in = true;
      if (phase === "pick") {
        const p = e.pointerType === "mouse" ? hit(e) : null;
        packs.forEach((q) => (q.hoverOn = q === p));
        canvas.style.cursor = p ? "pointer" : "";
      }
      if (stroke) stroke.push([e.clientX, e.clientY, performance.now()]);
    });
    canvas.addEventListener("pointerleave", () => { pointer.in = false; packs.forEach((q) => (q.hoverOn = false)); });
    canvas.addEventListener("pointerup", (e) => {
      if (phase === "pick" && waitPick && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12) {
        const p = hit(e);
        if (p) choose(p);
      }
      if (stroke) {
        const s = stroke;
        stroke = null;
        fading.push(s);
        tryCut(s);
      }
      down = null;
    });
    canvas.addEventListener("pointercancel", () => { stroke = null; down = null; });
    addEventListener("keydown", (e) => {
      if (!active || (e.key !== "Enter" && e.key !== " ")) return;
      if (phase === "pick" && waitPick) { e.preventDefault(); choose(packs[Math.floor(packs.length / 2)]); }
      else if (phase === "cut" && waitCut) { e.preventDefault(); doCut(Array.from({ length: 33 }, (_, k) => GUIDE_V + 0.012 * Math.sin(k * 0.7))); }
    });

    let camFix = null; // 切る場面ではカメラを動かさない（中の束を画面の決まった位置に合わせるため）
    const choose = (p) => {
      const r = waitPick;
      waitPick = null;
      chosen = p;
      camFix = camera.position.z;
      packs.forEach((q) => {
        q.hoverOn = false;
        if (q === p) return;
        q.gone = true;
        q.pos.set(q.pos.x * 1.6, -5, q.pos.z - 1);
        q.rot.set(0.8, q.rot.y, (Math.random() - 0.5) * 1.5);
      });
      setTimeout(() => {
        packs.filter((q) => q.gone).forEach(disposePack);
        packs = packs.filter((q) => !q.gone);
      }, 900);
      phase = "cut";
      layout();
      r(packs.indexOf(p));
    };

    // 引いた線を確かめて切る：パックの左右の端近くまで横切り、切れる高さの中にあること
    const tryCut = (s) => {
      if (!waitCut || !chosen) return;
      const len = s.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0);
      if (len < 25) return; // 触っただけ
      const pts = s.map(([x, y]) => toUv(chosen, x, y)).filter((q) => q && q[1] > 0.35 && q[1] < 1.1);
      const us = pts.map((q) => q[0]);
      if (!pts.length || Math.min(...us) > 0.14 || Math.max(...us) < 0.86) return wiggle();
      // 左から右へ並べて、32等分した位置の高さを線から取る（端より外は端の高さ）
      pts.sort((a, b) => a[0] - b[0]);
      let ys = Array.from({ length: 33 }, (_, k) => {
        const u = k / 32;
        const j = pts.findIndex((q) => q[0] >= u);
        const v = j < 0 ? pts[pts.length - 1][1] : j === 0 ? pts[0][1] : pts[j - 1][1] + ((pts[j][1] - pts[j - 1][1]) * (u - pts[j - 1][0])) / (pts[j][0] - pts[j - 1][0] || 1);
        return Math.min(CUT_MAX, Math.max(CUT_MIN, v));
      });
      for (let pass = 0; pass < 2; pass++) ys = ys.map((v, k) => (ys[Math.max(0, k - 1)] + v * 2 + ys[Math.min(32, k + 1)]) / 4);
      doCut(ys);
    };
    const wiggle = () => {
      if (!chosen) return;
      const p = chosen;
      tween(450, (k) => (p.shake = Math.sin(k * Math.PI * 6) * 0.06 * (1 - k)), (k) => k);
    };

    let cutOpts = null;
    const doCut = async (ys) => {
      const r = waitCut;
      if (!r || !chosen) return;
      waitCut = null;
      const p = chosen;
      const o = cutOpts;
      p.Ub.cutY.value.set(ys);
      p.Ub.cutSide.value = 1;
      p.top.visible = true;
      p.Ub.cutGlow.value = 1;
      o.onCut?.();
      phase = "out";
      const mid = ys[16];
      // 中のカードは、いまの位置（HTML の束と同じ位置）に残す
      const f = fitDeck();
      p.cards?.forEach((c, i) => {
        scene.attach(c);
        if (!f) return;
        const from = c.position.clone(), q0 = c.quaternion.clone();
        const to = f.center.clone().add(new THREE.Vector3(0, 0, 0.006 - i * 0.004));
        const q1 = new THREE.Quaternion();
        tween(380, (k) => { c.position.lerpVectors(from, to, k); c.quaternion.slerpQuaternions(q0, q1, k); });
      });
      // 封は上へ飛ぶ
      tween(800, (k) => {
        p.top.position.set(0.12 * k, 2.6 * k * k + 0.5 * k, 0.15 * k);
        p.top.rotation.set(-0.35 * k, 0.15 * k, -0.25 * k);
        p.mats.slice(2).forEach((m) => (m.opacity = 1 - k * k));
        p.Ub.cutGlow.value = 1 - k;
      }, (k) => k);
      // 中から光（レア度の色）
      const color = new THREE.Color(o.color);
      aura.color.copy(color);
      aura.position.copy(p.group.position).z -= 0.6;
      beam.material.color.copy(color);
      beam.position.copy(p.group.localToWorld(new THREE.Vector3(0, (mid - 0.5) * H + 0.15, 0.02)));
      beam.visible = true;
      tween(700, (k) => {
        aura.intensity = (o.high ? 14 : 6) * k;
        beam.scale.set(0.6 + 2.2 * k, 0.4 + (o.high ? 3.2 : 2) * k, 1);
        beam.material.opacity = 0.9 * k;
      });
      await wait(o.high ? 650 : 350);
      if (o.high) {
        o.onBeam?.();
        await tween(700, (k) => (p.shake = Math.sin(k * Math.PI * 14) * 0.035 * (1 - k * 0.5)), (k) => k);
        p.shake = 0;
      }
      // 袋の本体は下へ飛ぶ（束はそのまま）
      await tween(650, (k) => {
        p.body.position.y = -3.2 * k;
        p.body.rotation.x = 0.3 * k;
        beam.material.opacity = 0.9 * (1 - k);
        aura.intensity *= 0.95;
      }, (k) => k * k);
      r(true);
    };

    // 開けたときの光（足し算で重ねる板）
    const beam = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const x = c.getContext("2d");
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgb(255 255 255 / 1)");
      g.addColorStop(0.3, "rgb(255 255 255 / .6)");
      g.addColorStop(1, "rgb(255 255 255 / 0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 128);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      s.visible = false;
      return s;
    })();
    scene.add(beam);

    // ---------- 時間で動かす ----------
    const tweens = new Set();
    const easeOut = (k) => 1 - Math.pow(1 - k, 3);
    const tween = (ms, fn, ease = easeOut) => new Promise((ok) => tweens.add({ t0: performance.now(), ms, fn, ease, ok }));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    let raf = 0, last = 0, active = false;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const t = now / 1000;
      for (const tw of tweens) {
        const k = Math.min(1, (now - tw.t0) / tw.ms);
        tw.fn(tw.ease(k));
        if (k >= 1) { tweens.delete(tw); tw.ok(); }
      }
      const damp = 1 - Math.exp(-dt * 7);
      packs.forEach((p, i) => {
        p.hover += ((p.hoverOn ? 1 : 0) - p.hover) * damp;
        const bob = phase === "pick" && !p.gone ? Math.sin(t * 1.6 + i * 1.3) * 0.04 : phase === "cut" ? Math.sin(t * 1.2) * 0.02 : 0;
        const tilt = phase === "cut" && p === chosen && pointer.in && !stroke ? [pointer.y * -0.18, pointer.x * 0.25] : [0, 0];
        const g = p.group;
        g.position.x += (p.pos.x - g.position.x) * damp;
        g.position.y += (p.pos.y + bob + p.hover * 0.12 - g.position.y) * damp;
        g.position.z += (p.pos.z + p.hover * 0.3 - g.position.z) * damp;
        g.rotation.x += (p.rot.x + tilt[0] + Math.sin(t * 0.9 + i) * 0.04 - g.rotation.x) * damp;
        g.rotation.y += (p.rot.y + tilt[1] + Math.sin(t * 0.7 + i * 2) * 0.08 - g.rotation.y) * damp;
        g.rotation.z += (p.rot.z + (p.shake || 0) - g.rotation.z) * Math.min(1, damp * 3);
      });
      if (camFix != null) camera.position.z = camFix;
      else camera.position.z += (camDist() - camera.position.z) * (1 - Math.exp(-dt * 4));
      key.position.set(2 + pointer.x * 2, 3 + pointer.y * 2, 5);
      renderer.render(scene, camera);
      drawTrail(now);
    };

    // 引いている線（光る軌跡）と、切る目安の点線
    const drawTrail = (now) => {
      tctx.clearRect(0, 0, trail.width, trail.height);
      if (phase === "cut" && waitCut && chosen && !stroke) {
        const [x0, y0] = toScreen(chosen, -0.04, GUIDE_V), [x1, y1] = toScreen(chosen, 1.04, GUIDE_V);
        tctx.save();
        tctx.setLineDash([8, 8]);
        tctx.lineDashOffset = -now / 40;
        tctx.strokeStyle = "rgb(255 255 255 / .8)";
        tctx.lineWidth = 2;
        tctx.beginPath(); tctx.moveTo(x0, y0); tctx.lineTo(x1, y1); tctx.stroke();
        tctx.restore();
        // 左から右へ流れる光の点
        const k = ((now / 1600) % 1);
        const e = k < 0.75 ? easeOut(k / 0.75) : 1;
        const a = k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25;
        const px = x0 + (x1 - x0) * e, py = y0 + (y1 - y0) * e;
        const g = tctx.createRadialGradient(px, py, 0, px, py, 18);
        g.addColorStop(0, `rgb(255 255 255 / ${a})`);
        g.addColorStop(1, "rgb(255 255 255 / 0)");
        tctx.fillStyle = g;
        tctx.beginPath(); tctx.arc(px, py, 18, 0, Math.PI * 2); tctx.fill();
        tctx.font = "22px sans-serif";
        tctx.fillStyle = "rgb(255 255 255 / .9)";
        tctx.textAlign = "right";
        tctx.textBaseline = "middle";
        tctx.fillText("✂", x0 - 6, y0);
      }
      const lines = stroke ? [...fading, stroke] : fading;
      fading = fading.filter((s) => now - s[s.length - 1][2] < 700);
      tctx.save();
      tctx.lineCap = tctx.lineJoin = "round";
      tctx.shadowColor = "#fff";
      tctx.shadowBlur = 14;
      for (const s of lines) {
        for (let i = 1; i < s.length; i++) {
          const age = (now - s[i][2]) / 700;
          if (age >= 1) continue;
          tctx.strokeStyle = `rgb(255 240 255 / ${1 - age})`;
          tctx.lineWidth = 5 * (1 - age) + 1;
          tctx.beginPath();
          tctx.moveTo(s[i - 1][0], s[i - 1][1]);
          tctx.lineTo(s[i][0], s[i][1]);
          tctx.stroke();
        }
      }
      tctx.restore();
    };

    const clear = () => {
      tweens.forEach((tw) => tw.ok());
      tweens.clear();
      packs.forEach(disposePack);
      packs = [];
      chosen = null;
      camFix = null;
      deckOf = null;
      stroke = null;
      fading = [];
      beam.visible = false;
      aura.intensity = 0;
      waitPick?.(null);
      waitCut?.(null);
      waitPick = waitCut = null;
    };

    return {
      async show(kind, name, count) {
        clear();
        await fontReady;
        active = true;
        fit();
        phase = count > 1 ? "pick" : "cut";
        packs = Array.from({ length: count }, () => makePack(kind, name));
        packs.forEach((p, i) => { p.group.position.set((i - (count - 1) / 2) * 1.12, -4, 0); p.group.rotation.set(0.6, 0, 0); });
        if (count === 1) {
          // 選ばずに切る：パックを選ぶときと同じカメラの位置で止める
          chosen = packs[0];
          view = { w: 3 * 1.12 + 0.3, h: H * 1.35 };
          camera.position.z = camFix = camDist();
        } else {
          layout();
          camera.position.z = camDist() + 1.5;
        }
        if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
        if (count === 1) return 0;
        return new Promise((r) => (waitPick = r));
      },
      cut(opts) {
        cutOpts = opts;
        deckOf = opts.deck;
        if (chosen) { layout(); fillCards(chosen, opts.n); }
        aura.color.set(opts.color);
        aura.intensity = opts.high ? 3 : 0; // 高レアは切る前から後ろがほんのり光る
        return new Promise((r) => (waitCut = r));
      },
      stop() {
        active = false;
        phase = "idle";
        clear();
        cancelAnimationFrame(raf);
        raf = 0;
        renderer.clear();
        tctx.clearRect(0, 0, trail.width, trail.height);
      },
    };
  }
})();
