// オフライン閲覧用の Service Worker（新しいドメインと手元だけ。github.io では解除用の tools/sw-pages.js に差し替える）
// 初回に全ファイルを保存し、以降はキャッシュから即表示しつつ裏で最新に更新する（stale-while-revalidate）。
// ファイルを追加・削除したときは precache.js を更新し、VERSION を上げる。
const VERSION = "v130";
const CACHE = `sm27-${VERSION}`;
importScripts("precache.js"); // self.PRECACHE（保存するファイルの一覧）・self.PRECACHE_IMAGES（画像）
const PRECACHE = self.PRECACHE;
// フォント（Google Fonts）も保存してオフラインで使う。大きくて変わらないので、版を付けない別のキャッシュに持ち、
// 版の更新でも更新ボタン（refresh.js の hardRefresh）でも消さない
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const FONT_CACHE = "sm27-fonts";
// ほしいものリストのライブラリ（cdnjs の qrcode-generator・html2canvas）も保存してオフラインで使う。
// URL に版が入っていて中身が変わらないので、キャッシュにあれば取りに行かない。フォントと同じく版の更新でも更新ボタンでも消さない
const LIB_HOSTS = ["cdnjs.cloudflare.com"];
const LIB_CACHE = "sm27-lib";
// 周辺の地図（OpenFreeMap）のスタイル・タイル・フォント・スプライトも保存してオフラインで使う（版の更新でも更新ボタンでも消さない）。
// どれもキャッシュにあれば取りに行かない（回線が細いときに待たせないため）。スタイルとタイルの一覧（TileJSON。週ごとにタイルの版が変わる）とタイルは、「地図の保存」の「地図を更新」（map/offline.js）のときだけ取り直す。
// タイルは map/tiles.js の MAP_TILES（拡大率14。tools/map-tiles-editor.html で選ぶ）とその親（拡大率0〜13）だけを保存し、ほかは見ても保存しない。
// 見たタイルを保存するかと、範囲のタイルをまとめて取得するのは、マップの下の帯の「保存」ボタンの「地図の保存」（map/offline.js）で決める。
// タイルはセットと版を外した URL（/tiles/z/x/y.pbf）を鍵にして、タイルの一覧の版が変わっても保存済みを使う（版が変わるたびに全部取り直さないため）
importScripts("map/tiles.js"); // self.MAP_TILES
const MAP_HOSTS = ["tiles.openfreemap.org"];
const MAP_CACHE = "sm27-map";
const TILE_Z = 14;
// タイルの URL は /<セット>/<版>/z/x/y.pbf（セットは planet。OpenFreeMap が予備の backup_planet に切り替えることがある）。
// 鍵はセットと版を外した /tiles/z/x/y.pbf にする（v82〜83 の /planet/z/x/y.pbf も同じ鍵に移す）
const TILE_PATH_RE = /^\/([a-z_]+)\/(?:([^/]+)\/)?(\d+\/\d+\/\d+\.pbf)$/;
const TILE_RE = /^\/tiles\/(\d+)\/(\d+)\/(\d+)\.pbf$/; // 鍵
const mapKey = (url) => {
  const m = new URL(url).pathname.match(TILE_PATH_RE);
  return m ? `${new URL(url).origin}/tiles/${m[3]}` : url;
};
// タイルに、どちらで保存したか（auto：見て自動で、dl：まとめてダウンロード）と地図データの版（版つきの URL から）の印を付ける。
// 「地図の保存」（map/offline.js）の内訳の棒が使う
const tileVer = (url) => new URL(url).pathname.match(TILE_PATH_RE)?.[2] ?? "";
async function markTile(res, src, ver) {
  const headers = new Headers(res.headers);
  headers.set("x-sm27-src", src);
  if (ver) headers.set("x-sm27-ver", ver);
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers });
}
// 保存するタイル（"z/x/y"）：選んだ拡大率14のタイルと、それを含む拡大率0〜13のタイル
const MAP_KEEP = new Set(
  (self.MAP_TILES ?? []).flatMap((t) => {
    const [x, y] = t.split("/").map(Number);
    return Array.from({ length: TILE_Z + 1 }, (_, z) => `${z}/${x >> (TILE_Z - z)}/${y >> (TILE_Z - z)}`);
  })
);
const tileOf = (url) => new URL(url).pathname.match(TILE_RE)?.slice(1).join("/"); // 鍵が タイルなら "z/x/y"
// 選んでいないタイルを捨てる（タイル以外は残す）
async function trimMap(cache) {
  await Promise.all((await cache.keys()).filter((k) => tileOf(k.url) && !MAP_KEEP.has(tileOf(k.url))).map((k) => cache.delete(k)));
}
// v81 までは版つきの URL、v83 までは /planet/z/x/y.pbf でタイルを保存していたので、今の鍵に移す
async function migrateMap(cache) {
  for (const k of await cache.keys()) {
    const key = mapKey(k.url);
    if (key === k.url) continue;
    const res = await cache.match(k);
    if (res && !(await cache.match(key))) await cache.put(key, await markTile(res, "auto", tileVer(k.url)));
    await cache.delete(k);
  }
}
// 地図の保存の設定（map/offline.js が書く。{ auto: 見たタイルを保存するか, downloadedAt }）。無ければ保存する
const MAP_SETTINGS = "https://tiles.openfreemap.org/.sm27/settings";
const mapAuto = async (cache) => {
  try {
    return (await (await cache.match(MAP_SETTINGS))?.json())?.auto !== false;
  } catch {
    return true;
  }
};
// 画像（precache.js の PRECACHE_IMAGES）は { パス: 版 } で、版を付けた URL を鍵に別のキャッシュへ持つ。版が同じなら取り直さず、版の更新でも更新ボタンでも消さない
const IMG_CACHE = "sm27-img";
const FRESH_MS = 3 * 60 * 1000; // 取って3分以内のキャッシュは取り直さない
const IMAGES = self.PRECACHE_IMAGES || {};
const imgKey = (path) => new URL(`${path}?v=${IMAGES[path]}`, self.registration.scope).href;
const IMG_PATHS = new Map(Object.keys(IMAGES).map((p) => [new URL(p, self.registration.scope).pathname, p]));
// 条件付き（no-cache）で取る。初めて開いたとき、ページが表示したばかりの画像は 304 で済み、中身を送り直さない（版が変わっていれば新しい中身が届く）
async function fetchImage(cache, path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`fetch failed: ${path}`);
  await cache.put(imgKey(path), res.clone());
  return res;
}
// 版が変わった画像・新しい画像だけ取得し、一覧にない画像と古い版は消す
async function syncImages() {
  const cache = await caches.open(IMG_CACHE);
  const keep = new Set(Object.keys(IMAGES).map(imgKey));
  await Promise.all((await cache.keys()).filter((r) => !keep.has(r.url)).map((r) => cache.delete(r)));
  await Promise.all(Object.keys(IMAGES).map(async (p) => ((await cache.match(imgKey(p))) ? null : fetchImage(cache, p))));
}

// 裏で取り直したファイルが保存済みと違っていたら、取り直しがすべて終わったところで、開いている枠のページに知らせる
// （pwa.js が「更新があります！」を出す。途中で知らせると、読み込み直したときに古いファイルが混ざるため）
let revalidating = 0;
let changed = false;
async function differs(a, b) {
  if (a.headers.get("etag") && a.headers.get("etag") === b.headers.get("etag")) return false;
  const [x, y] = (await Promise.all([a.arrayBuffer(), b.arrayBuffer()])).map((buf) => new Uint8Array(buf));
  return x.length !== y.length || x.some((n, i) => n !== y[i]);
}
async function settle() {
  if (--revalidating > 0 || !changed) return;
  changed = false;
  for (const c of await self.clients.matchAll({ type: "window" })) if (c.frameType === "top-level") c.postMessage({ type: "sm27-updated" });
}

// コードを保存する。前の版のキャッシュに取って間もない応答があれば、取りに行かずに写す
// （更新ボタンで取り直した直後に版が上がっていたとき、同じファイルをもう一度取らないため）。
// 前の版がない（この端末で初めて保存する）ときは、ページが読み込んだばかりのファイルを HTTP キャッシュから写す（force-cache。サーバーに 304 を問い合わせ直さない）。
// 古い訪問の HTTP キャッシュが残っていても、保存した応答の Date が古いので、開いたときに fetch の3分のルールで裏で取り直して直る
async function precache() {
  const cache = await caches.open(CACHE);
  const olds = await Promise.all((await caches.keys()).filter((k) => /^sm27-v\d+$/.test(k) && k !== CACHE).map((k) => caches.open(k)));
  const init = olds.length ? { cache: "no-cache" } : { cache: "force-cache" };
  await Promise.all(
    PRECACHE.map(async (p) => {
      const url = new URL(p, self.registration.scope).href;
      for (const old of olds) {
        const hit = await old.match(url);
        if (hit && Date.now() - new Date(hit.headers.get("date")).getTime() < FRESH_MS) return cache.put(url, hit);
      }
      const res = await fetch(url, init);
      if (!res.ok) throw new Error(`fetch failed: ${p}`);
      return cache.put(url, res);
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(Promise.all([precache(), syncImages()]).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sm27-") && k !== CACHE && k !== FONT_CACHE && k !== LIB_CACHE && k !== IMG_CACHE && k !== MAP_CACHE).map((k) => caches.delete(k))))
      .then(() => caches.open(MAP_CACHE))
      .then((cache) => migrateMap(cache).then(() => trimMap(cache)))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && LIB_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(LIB_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone()); // SRI 付き・crossOrigin で読むので CORS の応答（opaque は保存しない）
        return res;
      })
    );
    return;
  }
  if (!sameOrigin && MAP_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(MAP_CACHE).then(async (cache) => {
        const key = mapKey(req.url);
        const tile = tileOf(key);
        // タイルは、範囲の中で、自動で保存するときだけ保存する。タイル以外（スタイル・一覧・フォント・スプライト）はいつも保存する
        const save = async (res) => {
          if (!res.ok) return res;
          if (!tile) cache.put(key, res.clone());
          else if (MAP_KEEP.has(tile) && (await mapAuto(cache))) markTile(res.clone(), "auto", tileVer(req.url)).then((r) => cache.put(key, r));
          return res;
        };
        // 取れない（オフラインで保存のない範囲など）タイル・フォントは、空（204）で返す。地図は空のタイル・文字なしとして描き、エラーを大量に出さない
        // （オンラインに戻ったら map.js が読み直す）。スタイル・一覧・スプライトはネットワークのエラーのまま（地図は「表示できません」を出す）
        const net = () => fetch(req).then(save).catch(() => (tile || url.pathname.startsWith("/fonts/") ? new Response(null, { status: 204 }) : Response.error()));
        // 「地図の保存」（map/offline.js）が取り直すときだけ、保存済みを返さず取りに行く。保存は offline.js が印を付けて行うので、ここでは保存しない
        if (req.cache === "no-cache" || req.cache === "reload") return fetch(req).catch(() => (tile ? new Response(null, { status: 204 }) : Response.error()));
        return (await cache.match(key)) || net();
      })
    );
    return;
  }
  if (!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;
  // test_ で始まるフォルダは試験ページ（グッズマップなど）。PWA の対象外で、キャッシュを通すとカレンダーが返るので、そのまま取得させる
  if (sameOrigin && url.pathname.includes("/test_")) return;

  // 画像は版つきのキャッシュにあればそれを返し、なければ取得して保存する（更新ボタンの取得時は直接ネットワークから取る）
  if (sameOrigin && IMG_PATHS.has(url.pathname)) {
    if (req.cache === "no-cache" || req.cache === "reload") {
      event.respondWith(fetch(req));
      return;
    }
    const path = IMG_PATHS.get(url.pathname);
    event.respondWith(
      caches.open(IMG_CACHE).then(async (cache) => (await cache.match(imgKey(path))) || fetchImage(cache, path).catch(() => fetch(req)))
    );
    return;
  }

  // 同一オリジンのキャッシュはクエリ文字列を外した URL で持つ。ページを index.html の URL で開いたとき（古いブックマークなど）は、フォルダの URL の保存分を使う
  const plain = sameOrigin ? url.origin + (req.mode === "navigate" ? url.pathname.replace(/\/index\.html$/, "/") : url.pathname) : req;
  event.respondWith(
    caches.open(sameOrigin ? CACHE : FONT_CACHE).then(async (cache) => {
      // マニフェストは常にネットワーク優先にする（古い内容を返すと、インストール済みアプリの表示設定などの更新が遅れるため）
      if (sameOrigin && url.pathname.endsWith(".webmanifest")) {
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(req, res.clone());
          return res;
        } catch {
          return cache.match(req);
        }
      }
      // ページからの最新確認（cache: no-cache / reload）はキャッシュを返さず、取得できたらキャッシュも更新する
      if (sameOrigin && (req.cache === "no-cache" || req.cache === "reload")) {
        try {
          const res = await fetch(req);
          if (res.ok) await cache.put(plain, res.clone());
          return res;
        } catch (err) {
          // ページ自体の再読み込み（Ctrl+R は no-cache の navigate）はオフラインなら保存済みを返す。
          // それ以外（更新ボタンの取得など）は失敗させる（オフラインで更新が成功したことにならないように）
          if (req.mode !== "navigate") throw err;
          const hit = await cache.match(plain, { ignoreSearch: true });
          if (hit) return hit;
          throw err;
        }
      }
      // ?at= などのクエリ付きでもページ本体はキャッシュを使う。ページはフォルダの URL（枠の ./ と calendar/・goods/・map/。iframe もここを通る）で持つ
      // （Vercel は /index.html を / に転送する（vercel.json）ので、index.html の URL では保存しない）
      const key = plain;
      const cached = await cache.match(key, { ignoreSearch: sameOrigin });
      // 取って間もないキャッシュ（更新ボタン・インストールの直後など）は、裏で取り直さない（回線を食って、画面に出す分が遅れるため）。
      // 取得時刻は保存した応答の Date。分からないとき（opaque など）は取り直す。新しい内容は、起動時の config.js（updatedAt）の確認や「更新があります！」（settle）、次の起動で届く
      if (cached && Date.now() - new Date(cached.headers.get("date")).getTime() < FRESH_MS) return cached;
      const old = sameOrigin ? cached?.clone() : null; // 中身が変わったかを比べる（cached はページに渡すので、先に写しを取る）
      revalidating++;
      const network = fetch(req)
        .then(async (res) => {
          if (res && (res.ok || res.type === "opaque")) await cache.put(key, res.clone());
          if (old && res?.ok && (await differs(old, res.clone()))) changed = true;
          return res;
        })
        .catch(() => cached);
      event.waitUntil(network.then(settle));
      return cached || network;
    })
  );
});
