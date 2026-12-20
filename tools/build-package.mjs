// パッケージ版（保存用）を作る：website/ を写し、index.html をダブルクリック（file://）するだけで、運行情報以外を手元で使えるようにした zip。
// 使い方：node tools/build-package.mjs [--out <フォルダ>] [--no-zip]
//   出力は dist/（git に入れない）の sm27app-YYYYMMDD/ と sm27app-YYYYMMDD.zip。--no-zip はフォルダだけ作る（tools/test-sites.mjs が使う）。
// file:// での振る舞いの違い（フォルダの URL・postMessage・運行情報・PWA・更新ボタン）は website/ 側にある（util.js の TT_UTIL.file など）。ここでは：
//   - Service Worker・マニフェスト・試験ページ（test_）を入れない。index.html の PWA:start〜PWA:end を消す
//   - 最終更新日時（assets/js/config.js の updatedAt）を作った時刻にする（デプロイと同じ）
//   - ネットのライブラリ（cdnjs）を assets/vendor/ に入れる（SRI で中身を確かめる。読むのは util.js の loadLib）
//   - フォント（Google Fonts の Dela Gothic One）を assets/vendor/fonts/ に入れ、各ページの読み込みをそちらに替える
//   - ライブラリとフォントのライセンスを assets/vendor/LICENSES.txt に、README.md（ライセンス・出典）とLICENSEを一番上に入れる
// 地図の背景（OpenFreeMap のタイル）は file:// から読めないので入れない（ネットに繋がっていれば出る）
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { basename, dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const OUT = args.includes("--out") ? args[args.indexOf("--out") + 1] : join(ROOT, "dist");
const ZIP = !args.includes("--no-zip");

const now = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Tokyo" }); // "YYYY-MM-DD HH:MM:SS"（日本時間）
const NAME = `sm27app-${now.slice(0, 10).replaceAll("-", "")}`;
const DIR = join(OUT, NAME);
const VENDOR = join(DIR, "assets/vendor");

const die = (msg) => {
  console.error(`build-package: ${msg}`);
  process.exit(1);
};
const get = async (url, headers = {}) => {
  const res = await fetch(url, { headers });
  if (!res.ok) die(`${url} を取得できませんでした（${res.status}）`);
  return Buffer.from(await res.arrayBuffer());
};
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath ?? e.path, e.name));
const edit = (path, fn) => {
  const before = readFileSync(path, "utf8");
  const after = fn(before);
  if (after === before) die(`${relative(DIR, path)} を書き換えられませんでした`);
  writeFileSync(path, after);
};

// ---------- 写す ----------
rmSync(DIR, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const SKIP = new Set(["sw.js", "manifest.webmanifest", "manifest-dev.webmanifest", "vercel.json", "robots.txt", "llms.txt"]);
cpSync(join(ROOT, "website"), DIR, {
  recursive: true,
  filter: (src) => {
    const rel = relative(join(ROOT, "website"), src);
    return !SKIP.has(rel) && !rel.split(sep)[0].startsWith("test_");
  },
});
cpSync(join(ROOT, "README.md"), join(DIR, "README.md"));
cpSync(join(ROOT, "LICENSE"), join(DIR, "LICENSE"));

edit(join(DIR, "index.html"), (s) => s.replace(/\s*<!-- PWA:start -->[\s\S]*?<!-- PWA:end -->/, ""));
edit(join(DIR, "assets/js/config.js"), (s) => s.replace(/^( {2}updatedAt: ")[^"]*(",)/m, `$1${now.slice(0, 16)}$2`));

// ---------- ライブラリ（cdnjs） ----------
// URL のすぐ後に書いてある SRI（"sha384-…"）で中身を確かめる。ライセンスは下の表から取る（新しいライブラリを足したら表にも足す）
const LICENSES = {
  "maplibre-gl": ["MapLibre GL JS（BSD-3-Clause）", "https://raw.githubusercontent.com/maplibre/maplibre-gl-js/v4.7.1/LICENSE.txt"],
  "qrcode-generator": ["qrcode-generator（MIT）", "https://raw.githubusercontent.com/kazuhikoarase/qrcode-generator/master/LICENSE"],
  html2canvas: ["html2canvas（MIT）", "https://raw.githubusercontent.com/niklasvh/html2canvas/v1.4.1/LICENSE"],
  "three.js": ["three.js（MIT）", "https://raw.githubusercontent.com/mrdoob/three.js/r160/LICENSE"],
};
mkdirSync(VENDOR, { recursive: true });
const libs = new Map(); // 置く名前 → { url, sri, lib }
for (const f of files(DIR).filter((f) => f.endsWith(".js"))) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/"(https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/([^/"]+)\/[^"]+)"/g)) {
    const sri = s.slice(m.index, m.index + 400).match(/"(sha(?:256|384|512)-[A-Za-z0-9+/=]+)"/)?.[1];
    if (!sri) die(`${m[1]} の SRI が見つかりません（${relative(DIR, f)}）`);
    const name = basename(m[1]);
    if (libs.has(name) && libs.get(name).url !== m[1]) die(`同じ名前のライブラリが2つあります：${name}`);
    libs.set(name, { url: m[1], sri, lib: m[2] });
  }
}
for (const [name, { url, sri, lib }] of libs) {
  if (!LICENSES[lib]) die(`${lib} のライセンスが表にありません`);
  const body = await get(url);
  const [alg, want] = sri.split(/-(.*)/s);
  if (createHash(alg).update(body).digest("base64") !== want) die(`${url} の中身が SRI と違います`);
  writeFileSync(join(VENDOR, name), body);
  console.log(`  ライブラリ：assets/vendor/${name}`);
}

// ---------- フォント（Google Fonts） ----------
// woff2 を返すよう、今のブラウザの User-Agent で CSS を取る。文字の範囲ごとに分かれたファイルをすべて入れる
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
mkdirSync(join(VENDOR, "fonts"), { recursive: true });
let css = (await get(FONT_CSS, { "User-Agent": UA })).toString("utf8");
const fontUrls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))];
if (!fontUrls.length) die("フォントの CSS にファイルがありません");
for (const [i, url] of fontUrls.entries()) {
  const name = `dela-gothic-one-${i}.${url.split(".").pop()}`;
  writeFileSync(join(VENDOR, "fonts", name), await get(url));
  css = css.replaceAll(`url(${url})`, `url(${name})`);
}
writeFileSync(join(VENDOR, "fonts/dela-gothic-one.css"), css);
console.log(`  フォント：assets/vendor/fonts/（${fontUrls.length}ファイル）`);
// 各ページの読み込み（preconnect・非同期の preload・noscript）を、同梱の CSS の読み込み1つに替える
for (const f of files(DIR).filter((f) => f.endsWith(".html"))) {
  const s = readFileSync(f, "utf8");
  if (!s.includes("fonts.googleapis.com")) continue;
  const href = relative(dirname(f), join(VENDOR, "fonts/dela-gothic-one.css")).split(sep).join("/");
  edit(f, (s) =>
    s
      .replace(/^\s*<link rel="preconnect" href="https:\/\/fonts\.(googleapis|gstatic)\.com"[^>]*>\r?\n/gm, "")
      .replace(/^(\s*)<link rel="preload" href="https:\/\/fonts\.googleapis\.com\/[^>]*>/m, `$1<link rel="stylesheet" href="${href}">`)
      .replace(/^\s*<noscript><link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/[^>]*><\/noscript>\r?\n/m, "")
  );
  if (readFileSync(f, "utf8").includes("fonts.g")) die(`${relative(DIR, f)} に Google Fonts の読み込みが残っています`);
}

// ---------- ライセンス ----------
const notes = [["Dela Gothic One（SIL Open Font License 1.1）", "https://raw.githubusercontent.com/google/fonts/main/ofl/delagothicone/OFL.txt"], ...[...new Set([...libs.values()].map((x) => x.lib))].map((lib) => LICENSES[lib])];
let text = "このフォルダ（assets/vendor/）に入れたフォント・ライブラリのライセンス\n";
for (const [title, url] of notes) text += `\n${"=".repeat(72)}\n${title}\n${url}\n${"=".repeat(72)}\n\n${(await get(url)).toString("utf8").trim()}\n`;
writeFileSync(join(VENDOR, "LICENSES.txt"), text);

// ---------- zip ----------
if (ZIP) {
  const zip = join(OUT, `${NAME}.zip`);
  rmSync(zip, { force: true });
  // Windows は標準の tar（bsdtar）が zip を作れる。ほかは zip コマンド
  if (process.platform === "win32") execFileSync(join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-a", "-c", "-f", zip, "-C", OUT, NAME]);
  else execFileSync("zip", ["-r", "-q", zip, NAME], { cwd: OUT });
  if (!existsSync(zip)) die("zip を作れませんでした");
  console.log(`build-package: ${zip}`);
} else {
  console.log(`build-package: ${DIR}`);
}
