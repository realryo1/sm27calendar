// オフライン閲覧用の Service Worker（新しいドメインと手元だけ。github.io では解除用の tools/sw-pages.js に差し替える）
// 初回に全ファイルを保存し、以降はキャッシュから即表示しつつ裏で最新に更新する（stale-while-revalidate）。
// ファイルを追加・削除したときは precache.js を更新し、VERSION を上げる。
const VERSION = "v82";
const CACHE = `sm27-${VERSION}`;
importScripts("precache.js"); // self.PRECACHE（保存するファイルの一覧）・self.PRECACHE_IMAGES（画像）
const PRECACHE = self.PRECACHE;
// フォント（Google Fonts）も保存してオフラインで使う。大きくて変わらないので、版を付けない別のキャッシュに持ち、
// 版の更新でも更新ボタン（app.js の hardRefresh）でも消さない
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const FONT_CACHE = "sm27-fonts";
// ほしいものリストのライブラリ（cdnjs の qrcode-generator・html2canvas）も保存してオフラインで使う。
// URL に版が入っていて中身が変わらないので、キャッシュにあれば取りに行かない。フォントと同じく版の更新でも更新ボタンでも消さない
const LIB_HOSTS = ["cdnjs.cloudflare.com"];
const LIB_CACHE = "sm27-lib";
// 周辺の地図（OpenFreeMap）のスタイル・タイル・フォント・スプライトも、見たぶんだけ保存してオフラインで使う（版の更新でも更新ボタンでも消さない）。
// どれもキャッシュにあれば取りに行かない（回線が細いときに待たせないため）。スタイルとタイルの一覧（TileJSON。週ごとにタイルの版が変わる）は更新ボタンのときだけ取り直す。
// タイルは版を外した URL（/planet/z/x/y.pbf）を鍵にして、タイルの一覧の版が変わっても保存済みを使う（版が変わるたびに全部取り直さないため）。増えすぎないよう古い順に削る
const MAP_HOSTS = ["tiles.openfreemap.org"];
const MAP_CACHE = "sm27-map";
const MAP_MAX = 4000;
const TILE_VER_RE = /^\/planet\/[^/]+\/(\d+\/\d+\/\d+\.pbf)$/; // /planet/<版>/z/x/y.pbf
const mapKey = (url) => {
  const m = new URL(url).pathname.match(TILE_VER_RE);
  return m ? `${new URL(url).origin}/planet/${m[1]}` : url;
};
// ピン（会場）から MAP_FAR_KM より遠いタイルは、見た後でも捨てる（会場から離れた範囲は使わないため）。ピンの座標は precache.js の MAP_PINS
const MAP_FAR_KM = 50;
const TILE_RE = /\/(\d+)\/(\d+)\/(\d+)\.pbf$/; // タイル（z/x/y）。フォント・スプライト・TileJSON は対象外
const kmBetween = ([la1, lo1], [la2, lo2]) => {
  const r = Math.PI / 180;
  const h = Math.sin(((la2 - la1) * r) / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
};
// タイルの中心（緯度経度）。Web メルカトルの式
const tileCenter = (z, x, y) => {
  const n = 2 ** z;
  return [(Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + 0.5)) / n))) * 180) / Math.PI, ((x + 0.5) / n) * 360 - 180];
};
const tileFar = (k) => {
  const pins = self.MAP_PINS ?? [];
  const m = new URL(k.url).pathname.match(TILE_RE);
  if (!m || !pins.length) return false;
  const c = tileCenter(+m[1], +m[2], +m[3]);
  return pins.every((p) => kmBetween(c, p) > MAP_FAR_KM);
};
async function trimMap(cache) {
  const keys = await cache.keys();
  const far = new Set(keys.filter(tileFar));
  await Promise.all([...far].map((k) => cache.delete(k)));
  const rest = keys.filter((k) => !far.has(k));
  await Promise.all(rest.slice(0, Math.max(0, rest.length - MAP_MAX)).map((k) => cache.delete(k)));
}
// v81 までは版つきの URL でタイルを保存していたので、版を外した鍵に移す
async function migrateMap() {
  const cache = await caches.open(MAP_CACHE);
  for (const k of await cache.keys()) {
    const key = mapKey(k.url);
    if (key === k.url) continue;
    const res = await cache.match(k);
    if (res && !(await cache.match(key))) await cache.put(key, res);
    await cache.delete(k);
  }
}
// 画像（precache.js の PRECACHE_IMAGES）は { パス: 版 } で、版を付けた URL を鍵に別のキャッシュへ持つ。版が同じなら取り直さず、版の更新でも更新ボタンでも消さない
const IMG_CACHE = "sm27-img";
const FRESH_MS = 3 * 60 * 1000; // 取って3分以内のキャッシュは取り直さない
const IMAGES = self.PRECACHE_IMAGES || {};
const imgKey = (path) => new URL(`${path}?v=${IMAGES[path]}`, self.registration.scope).href;
const IMG_PATHS = new Map(Object.keys(IMAGES).map((p) => [new URL(p, self.registration.scope).pathname, p]));
async function fetchImage(cache, path) {
  const res = await fetch(path, { cache: "reload" });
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

self.addEventListener("install", (event) => {
  event.waitUntil(Promise.all([caches.open(CACHE).then((c) => c.addAll(PRECACHE)), syncImages()]).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sm27-") && k !== CACHE && k !== FONT_CACHE && k !== LIB_CACHE && k !== IMG_CACHE && k !== MAP_CACHE).map((k) => caches.delete(k))))
      .then(() => migrateMap().catch(() => {}))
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
        const save = (res) => {
          if (res.ok) cache.put(key, res.clone()).then(() => trimMap(cache));
          return res;
        };
        // 更新ボタン（app.js の hardRefresh）がスタイル・タイルの一覧を取り直すときだけ、保存済みを返さず取りに行く
        if (req.cache === "no-cache" || req.cache === "reload") return fetch(req).then(save);
        return (await cache.match(key)) || fetch(req).then(save);
      })
    );
    return;
  }
  if (!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;
  // delay/ は姉妹プロジェクト（運行情報）への転送ページ。キャッシュを通すとカレンダーが返るので、そのまま取得させる
  if (sameOrigin && url.pathname.includes("/delay/")) return;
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

  // index.html はデプロイのたびに自サイトのファイルへ ?v=（版）を付けて読み込む（deploy-pages.yml）。キャッシュは版を外した URL で持つ
  const plain = sameOrigin ? url.origin + url.pathname : req;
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
          if (res.ok) cache.put(plain, res.clone());
          return res;
        } catch (err) {
          // ページ自体の再読み込み（Ctrl+R は no-cache の navigate）はオフラインなら保存済みを返す。
          // それ以外（更新ボタンの取得など）は失敗させる（オフラインで更新が成功したことにならないように）
          if (req.mode !== "navigate") throw err;
          const page = url.pathname.endsWith("/") ? new URL("index.html", url).href : plain;
          const hit = await cache.match(page, { ignoreSearch: true });
          if (hit) return hit;
          throw err;
        }
      }
      // ?at= などのクエリ付きでもページ本体はキャッシュを使う。ページはフォルダごとの index.html（カレンダーと goods/・map/。iframe もここを通る）
      const key = sameOrigin && req.mode === "navigate" && url.pathname.endsWith("/") ? new URL("index.html", url).href : plain;
      const cached = await cache.match(key, { ignoreSearch: sameOrigin });
      // 取って間もないキャッシュ（更新ボタン・インストールの直後など）は、裏で取り直さない（回線を食って、画面に出す分が遅れるため）。
      // 取得時刻は保存した応答の Date。分からないとき（opaque など）は取り直す。新しい内容は、起動時の data.js の確認や次の起動で届く
      if (cached && Date.now() - new Date(cached.headers.get("date")).getTime() < FRESH_MS) return cached;
      const network = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === "opaque")) cache.put(key, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
