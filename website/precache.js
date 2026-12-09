// 公開先。デプロイ時に tools/split-sites.sh が書き換える（"app"：新しいドメイン（Vercel）、"pages"：github.io）。手元は "dev"。
// index.html（マニフェスト）・nav.js（サイドバー）・pwa.js（PWA と引っ越しの案内）・refresh.js（更新ボタン）・calendar/index.html（サイドバーの分を空けるか）が見る。index.html では最初に読み込む。
// github.io は PWA を外している（保存はしない）が、更新ボタンが取得する一覧としてこのファイルを使う
self.SM27_SITE = "dev";
// パッケージ版（tools/build-package.mjs の zip。index.html をダブルクリックして file:// で開く）は "file"：サイドバーは出し、運行情報・PWA・更新ボタンは出さない
if (self.location?.protocol === "file:") self.SM27_SITE = "file";

// オフライン用に保存するファイルの一覧（sw.js と、更新ボタンの取得対象で共用）
// ファイルを追加・削除したときはここを更新し、sw.js の VERSION を上げる。
self.PRECACHE = [
  // アプリの枠（サイドバー・更新・PWA）
  "./",
  "index.html",
  "precache.js",
  "manifest.webmanifest",
  "assets/css/base.css",
  "assets/css/nav.css",
  "assets/css/app.css",
  "assets/js/theme.js",
  "assets/js/util.js",
  "assets/js/nav.js",
  "assets/js/refresh.js",
  "assets/js/pwa.js",
  // 枠の中の iframe（カレンダー・グッズ・マップ）が、枠から安全な余白をもらう
  "assets/js/embed.js",
  // 年に関係ない設定と、その年のカレンダーのデータ（どちらも枠とカレンダーが読む）
  "assets/js/config.js",
  "assets/2027/data.js",
  // カレンダー（calendar/。枠の中の iframe）
  "calendar/",
  "calendar/index.html",
  "calendar/style.css",
  "calendar/app.js",
  "calendar/train-view.js",
  // 雪ミク電車（共通の部分と、その年の時刻表。マップも読む）
  "assets/js/train.js",
  "assets/2027/train.js",
];

// 画像の一覧（{ パス: 版 }）。コードとは別の長持ちのキャッシュ（sm27-img）に持ち、更新ボタンでも版が同じなら取り直さない。
// 画像を置き換えたら、その行の版を上げる（上げないと端末に古い画像が残る）。追加・削除したときは、この一覧と sw.js の VERSION を更新する。
self.PRECACHE_IMAGES = {
  "favicon.ico": 1,
  "assets/img/favicon-32.png": 1,
  "assets/img/icon-maskable-512.png": 1,
  // 年ごとの画像
  "assets/2027/img/irenaoshi.JPG": 1,
  "assets/2027/img/souchou.png": 1,
  "assets/2027/img/wingbay2F.svg": 2,
  "assets/2027/img/yukimiku_h.png": 1,
  "assets/2027/img/yukimiku_y.png": 1,
};
// 引っ越しの案内（github.io だけ）で表示する新しいアイコン（Vercel ではデプロイ時に assets/img/app/ を削除するため、含めない。手元では案内を出さないので含めない）
if (self.SM27_SITE === "pages") self.PRECACHE_IMAGES["assets/img/app/icon-maskable-512.png"] = 1;
// github.io はマニフェストを消している（tools/split-sites.sh）ので、更新ボタンで取得しない
if (self.SM27_SITE === "pages") self.PRECACHE = self.PRECACHE.filter((p) => !p.endsWith(".webmanifest"));

// グッズ（goods/）と会場マップ（map/。データは assets/2027/goods.js、その整理は assets/js/catalog.js、共通のCSSは assets/css/base.css）。サイドバーから開く。
// github.io ではサイドバーを出さないので、更新ボタンでも取得しない
self.PRECACHE_GOODS = [
  "assets/2027/goods.js",
  "assets/js/catalog.js",
  "goods/",
  "goods/index.html",
  "goods/wishlist.css",
  "goods/goods.css",
  "goods/wishlist.js",
  "goods/goods.js",
  "map/",
  "map/index.html",
  "map/map.css",
  "map/map.js",
  "map/rail.js",
  "map/chika.js",
  "map/tiles.js",
  "map/offline.js",
];
if (self.SM27_SITE !== "pages") self.PRECACHE.push(...self.PRECACHE_GOODS);
