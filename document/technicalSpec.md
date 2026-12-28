# SNOWMIKU2027非公式アプリ技術仕様

SNOWMIKU2027非公式アプリ（`sm27calendar`）全体の構成・仕様・開発運用手順です。食い違うときはコードが正です。ほかの文書は[AGENTS.md](../AGENTS.md)の「文書の引き方」を参照してください。

長いので、全部は読まず、下の表で節を決めて`### 4.1`のような見出しを検索し、その節だけを読みます。

|やりたいこと|読む節|主なファイル（`website/`から）|
|---|---|---|
|どのファイルが何をするか知る|1|—|
|予定・会場の情報を直す|2.3、5.3|`assets/2027/data.js`|
|カレンダーの表示・操作を直す|2.1|`calendar/app.js`・`calendar/style.css`|
|雪ミク電車の現在位置・時刻を直す|2.2|`assets/js/train.js`・`calendar/train-view.js`|
|サイドバー・下のバー・iframeを直す|3|`index.html`・`assets/js/nav.js`・`assets/css/nav.css`・`assets/css/app.css`|
|セーフエリア・余白・ぼかしを直す|3の「埋め込み用パラメータ」|`assets/js/embed.js`・`assets/css/base.css`|
|周辺の地図（ピン・路線図・地下街）を直す|4.1、4.2|`map/map.js`・`map/rail.js`・`map/chika.js`・`map/offline.js`|
|会場マップ（SVG）を直す|4.3、5.3|`map/map.js`・`assets/2027/data.js`|
|グッズの一覧・しぼり込みを直す|5.1|`goods/goods.js`・`assets/js/catalog.js`|
|ほしいものリストを直す|5.2|`goods/wishlist.js`・`goods/wishlist.css`|
|グッズガチャを直す|[gachaSpec.md](gachaSpec.md)|`goods/gacha/`|
|グッズ・ブースのデータを足す|5.3|`assets/2027/data.js`|
|オフライン保存・更新ボタン・更新の知らせを直す|6|`sw.js`・`precache.js`・`assets/js/refresh.js`・`assets/js/pwa.js`|
|動作を軽くする|7|—|
|色・フォントを変える|1の`theme.css`の行|`assets/2027/theme.css`|
|画像を足す・差し替える|9.3、10.1|`precache.js`の`PRECACHE_IMAGES`|
|エディタ（`tools/`）を使う|9.2|—|
|テスト・デプロイ・パッケージ版|9.1、9.4、9.5|—|
|保存キーを調べる・足す|10.2|—|

## 1. 全体構成

ビルド不要の静的サイト（HTML/CSS/JavaScriptのみ）です。公開時のみGitHub Actionsで`updatedAt`の更新、公開先ごとの作り分け、esbuildによるJS/CSS圧縮を行います。

|パス|内容|
|---|---|
|`website/index.html`|アプリの枠（トップページ）。サイドバーと、カレンダー・マップ・グッズ・運行情報のiframe。title・description・OGP・canonical・マニフェストはここに静的に記述。カレンダーのiframe（`.app-home`）はここのインラインスクリプトで最初に作る|
|`website/precache.js`|公開先フラグ（`SM27_SITE`）と、オフライン保存対象ファイル一覧（`PRECACHE`・`PRECACHE_IMAGES`・`PRECACHE_GOODS`）。`sw.js`と同じルートに置く|
|`website/sw.js`|オフライン閲覧用Service Worker（新しいドメインと手元用）。サイト全体を制御するためルートに置く|
|`website/manifest.webmanifest`|本番用Web App Manifest（手元・開発用は`manifest-dev.webmanifest`）|
|`website/favicon.ico`|ブラウザがルートを見に行くのでルートに置く|
|`website/robots.txt`|検索エンジン・AIクローラ向け制御（新ドメインは全許可・`/test_`除外、github.ioは`split-sites.sh`で`Disallow: /`に差し替え）。`vercel.json`で`charset=utf-8`配信。パッケージ版・PWAキャッシュ対象外|
|`website/llms.txt`|AI・LLM向けの構造化データ案内（`assets/2027/data.js`の構造・主要ページ・注意事項を記載）。`index.html`の`<main>`からも案内し、`vercel.json`で`charset=utf-8`配信（`data.js`も同様）。github.io・パッケージ版・PWAキャッシュ対象外|
|`website/assets/js/nav.js`|サイドバー／下部バーによる画面切り替え、2カラム時の日付バー、iframe管理、カレンダーとのやりとり（`SM27_HOME`）とマップ⇄グッズ間のメッセージ中継|
|`website/assets/js/refresh.js`|更新ボタンの処理（`hardRefresh`）と起動時の最新確認|
|`website/assets/js/pwa.js`|Service Worker登録・解除、インストール案内、github.io向け引っ越し案内|
|`website/assets/js/theme.js`|テーマ（ライト／ダーク／OS追従）の一元管理（`window.SM27_THEME`：`get`・`resolved`・`isDark`・`set`・`toggle`）。全ページの`head`で同期読み込みし、`localStorage`（`sm27-theme`）・`<meta name="color-scheme">`・`<meta name="theme-color">`（`theme.css`の`--col-paper`から動的取得）・`html[data-theme]`・`storage`イベント・親枠⇄iframe間の`postMessage`・`sm27-theme`カスタムイベントを同期する（UIボタン未配置、既定はOS追従）|
|`website/assets/js/util.js`|共通関数（`window.TT_UTIL`：エスケープ・改行・時刻・曜日・日付バーのボタン`dayChips`・2カラム持ち手`splitter`・独立タッチスクロール`touchPan`・ガラスバー`glassBar`）と、iOSページ全体拡大の抑止（`gesturestart`・`gesturechange`）。枠・カレンダー・グッズ・マップで共用|
|`website/assets/js/config.js`|年に関係ない設定（`window.TT_DATA`）：最終更新日時`updatedAt`（ここ1か所だけ。デプロイ時に自動で書き換える）・画面の決まった文言・サイドバー`nav`・引っ越しの案内`migrate`。枠とカレンダーが読む|
|`website/assets/js/train.js`|雪ミク電車の年に関係ないデータ（停留場・SVG路線図座標・OSM停留場座標`GEO`・乗継指定駅）と、共通の位置計算（`dayType`・`keypoints`・`locate`・`parseAt`）。`window.TT_TRAIN`。`assets/2027/data.js`の`train`を取り込んで使う。カレンダーとマップで共用|
|`website/assets/js/embed.js`|枠の中のiframe（カレンダー・グッズ・マップ）の下ごしらえ。枠から安全な余白（`--safe-*`）と下のバーの重なり（`--embed-nav-h`）をもらい、`.is-embed`を付ける|
|`website/assets/js/catalog.js`|グッズのデータの整理（`window.TT_CATALOG`）。年データ（`window.TT_YEAR`）を売り場・ブースごとに分け、タグ（`placeEvents`の予定の色から共通の`.theme-*`を付与）・検索・データの書き写しの確認と、`event`で指した予定から日時・場所・リンクを引く部品（`eventOf`・`whenOf`・`notices`・`officialMaps`）を持つ。グッズとマップが読む（5.1）|
|`website/assets/css/base.css`|共通のUI構造とレイアウト土台（背景・セーフエリア・ガラスバー・フッター・隙間`--gap`・2カラムの持ち手`.split`）と、グッズ・マップの共通部品（ページの枠`.shell`・左右の金の帯・選ぶボタン`.chip`・アイコンの変数）。枠・カレンダー・グッズ・マップで共用。年ごとの配色・フォント・テーマ色は`assets/2027/theme.css`に分離|
|`website/assets/css/nav.css`|枠とカレンダーで共通：バーの大きさ（`--nav-w`・`--nav-h`など）・向き、日付バーのボタン、曜日の色（各ページのCSSの後に読み込み）|
|`website/assets/css/app.css`|枠のスタイル（サイドバー・切り替え先iframe・インストール案内・引っ越し案内）|
|`website/assets/img/`|ルート固定の公開画像（アイコン・OGP。OGPはインストール画面のスクリーンショットも兼ねる）。アプリのアイコンは`icon-app-512.png`（新しいドメイン）と`icon-calendar-512.png`（github.ioと引っ越し案内の今のアイコン）|
|`website/assets/2027/`|その年だけのデータ・デザインシステム・画像。年が変わったら、このフォルダを丸ごと作り直す|
|`website/assets/2027/data.js`|その年の全データ（`window.TT_YEAR`）を一元管理する単一ファイル。`year`・`updated`・`event`（サイト名・会場・免責・凡例・入れ直し案内画像）・`calendar`（時間帯・日付・イベント）・`train`（文言・ダイヤ画像・運行期間・祝日・時刻表・路線図ピン）・`map`（周辺地図`osm`・会場マップ`floors`・`spots`）・`goods`（グッズ`items`・ブース`booths`・売り場`places`/`placeEvents`・情報元`notices`・`popup`/`live`）を持つ。同じことは2か所に書かず、マップ・グッズは`event`（予定の`id`）で予定を指して日時・場所・リンク・色を引く（5.3）。枠・カレンダー・グッズ・マップが共用し、デプロイ時のesbuild圧縮対象外（コメント・整形を保ちAIからも読みやすくする）|
|`website/assets/2027/theme.css`|その年のデザインシステム（ライト／ダークのカラーパレット`--col-*`・グラデーション・すりガラス配色・会場/タグ/ピン共通テーマ色`.theme-*`・フォント変数）。全ページで`base.css`の直前に読み込む|
|`website/assets/2027/img/`|その年の画像（雪ミク電車の運行ダイヤ`yukimiku_h.webp`・`yukimiku_y.webp`、早朝待機の案内図`souchou.webp`、ウイングベイ2Fの床`wingbay2F.svg`、入れ直し案内`irenaoshi.webp`）|
|`website/calendar/`|カレンダー本体（`index.html`・`app.js`：描画・ピンチ拡大縮小・並べ替え・スマホの日付バー・更新ボタンの吹き出し、`train-view.js`：雪ミク電車の在線予測、`style.css`）。枠の中のiframeとして開き、直接開くと引数と`#日付`を持ったまま枠へ移る|
|`website/goods/`|グッズ一覧・ほしいものリストのページ（`index.html`、ページ本体とカード`goods.js`、ほしいものリスト`wishlist.js`・`wishlist.css`、一覧`goods.css`）。マップと共通のデータの整理は`assets/js/catalog.js`、CSSは`base.css`。`gacha/`はグッズガチャ（[gachaSpec.md](gachaSpec.md)）|
|`archive/`|公開しない保管場所（`website/`の外なのでデプロイに含まれない）。`goods/data-2026fix.js`：前年（2026年）のグッズ・マップのデータ。書き方の見本で、`tools/map-editor.html`からも開ける（古い書き方の`window.GM_DATA`・`floor: "公式物販"`のまま）|
|`website/map/`|周辺の地図・会場マップのページ（`index.html`・`map.js`・`map.css`・`rail.js`・`chika.js`・`tiles.js`・`offline.js`）|
|`document/`|文書。一覧はAGENTS.mdの「文書の引き方」|
|`tools/`|アイコン・OGP生成HTML（`icon-app.html`・`iconnew.html`・`icon.html`・`ogp.html`・`ogp-gacha.html`）、会場マップ配置エディタ（`map-editor.html`）、路線図エディタ（`rail-editor.html`）、地下街の形の変換（`plateau-chika.py`）・地下街エディタ（`chika-editor.html`）、保存タイルエディタ（`map-tiles-editor.html`）、グッズガチャの画像の切り抜きエディタ（`gacha-editor.html`）、グッズガチャの小さなthree.jsを作る道具（`build-three.mjs`）、簡易メッシュエディタ（`mesh-editor.html`）、デプロイ支援（`deploy-pages.mjs`・`split-sites.sh`・`sw-pages.js`）、パッケージ版（`build-package.mjs`。9.5）、新旧サイト自動テスト（`test-sites.mjs`）|
|`.github/workflows/deploy-pages.yml`|GitHub Pages・Vercelへのビルド加工および同時デプロイワークフロー|
|`.vscode/launch.json`|VSCodeのF5デプロイ設定（単体・一括・確認のみ）|

---

## 2. カレンダーと雪ミク電車

### 2.1 カレンダー本体（`calendar/app.js`・`assets/2027/data.js`・`calendar/style.css`）

- **レイアウト**：幅641px以上で2カラム（左：時間割、右：会場一覧）、640px以下で1カラム。1カラム時は入れ子スクロールをやめ、時間割のスクロール枠（`.tt-scroll`、`overscroll-behavior: none`）の1本の中に時間割（`.tt`）と会場一覧（`.main__inner`：`position: sticky; left: 0; width: 100%; touch-action: pan-y`）を縦に続けてシームレスにスクロールする（`.tt`が画面外に出たらヒントを隠し、日付バーは常時表示して各日へ戻れる）。スマホで上端の安全域（`--safe-t`）がある場合は、ステータスバー裏に2層のグラデーションぼかし（`base.css`の`.top-blur`）を重ねる。2カラム時はページ全体ではなく各列が独立してスクロールし、タッチ操作では`util.js`の`touchPan`により左右の列を別の指で同時に操作できる（ページ全体を`touchPan`するとiOSで振動するため要素スクロールを採用）。
- **2カラムの持ち手**：`util.js`の`splitter`を使用（グッズと共通。見た目と、選ぶと持ち手の列が`--split-extra`だけ広がる動きは`base.css`の`.split`。マウスが乗ったときは`:hover`ではなく、`splitter`がマウスのときだけ付ける`.is-hover`で広げる）。初期幅はカレンダーが50%（1023px以下では会場が4列入るよう60%）、下限は左300px・右260px（画面の幅が変わったら`splitter`がかけ直す）。幅は`localStorage`の`sm27-board-w`に保存する。ドラッグ中は`splitter`が会場一覧に`.is-frozen`を付け、会場カードの中身を押した時の幅（`--cw`）のまま止め、確定後に組み直す。高さはAndroid Chromeの`dvh`残留対策として`innerHeight`から`--app-h`を設定する。
- **時間軸と拡大縮小**：表示時間帯は`data.js`の`range`（6〜23時）。縦ピンチ（時間方向：28〜220px/時、偶数px丸め）と横ピンチ（会場列幅：75〜420px）に対応。PCでは`Ctrl+ホイール`で縦、`Ctrl+Shift+ホイール`で横を拡大縮小する。タッチのピンチ中は`--hour`・`--colmin`やスクロール位置を変えず表全体（`.tt.is-pinching`）を`transform`（`translate3d`・`scale`）でGPU合成し、日付帯・会場見出し・時刻軸・カード内文字は逆変換で位置と縦横比を保ち（予定の文字は、見出しの下に貼り付く位置も計算して合わせる。ピンチ中の`.ev`は`overflow: clip`にする。`hidden`だと貼り付きの基準が変わって文字が下がる）、指を離したときに正確なレイアウトとスクロールへ確定する。縮小時は`fitEvents`で予定カードの中身を「バッジ→サブタイトル→時刻→OPEN文字→`shortTitle`」の順に段階的に省略し（`data.js`で`keepSub: true`を付けた予定のサブタイトルは隠さない）、境界でのちらつきを防ぐため復帰時に`SLACK = 10px`の余裕を設ける。
- **1つの列にまとめた予定**：中身の違う予定を同じ会場記号（`letter`）の1つの列にまとめるときは、列の見出しを`colTitle`、会場カードの見出しを`cardTitle`で書く（無ければ`shortTitle`・`title`。2027年はDさっぽろ雪まつり：雪ミク雪像とゴールデンカムイ×雪ミク）。会期（`period`）が全部の予定で同じカードは、日付の並びの代わりに会期をカードの上に1回だけ出し、各予定の枠には出さない。同じ列で時間が重なる予定は全幅のまま重ね、`front: true`の予定を前面に出す（`.ev--front`）。ホバー中・キーボードで選択中の予定は後ろの予定でも前面に出す。重なり順は列の中だけで決め（`.tt-col`の`isolation: isolate`）、時刻軸より前には出さない。`blockTheme`を書いた予定は、カレンダーの枠だけその色（`.theme-*`）にする（雪ミク雪像のライトアップは薄めのピンク`blush`）。
- **連動企画**（`data.js`の`calendar.collabs`・`app.js`の`collabCards`）：会場一覧の公式と非公式の間に、表題（`config.js`の`site.collabTitle`）とカードを書いた順に並べる。カレンダーの列には出さず、会場記号も出さない。
  - 書き方は`events`と同じ。`id`は必須で、カードの`id`は`venue-（id）`になる。`start`が無ければ時間の行を出さない。
  - `mapDisp`・`letter`・`wide`を書いたものは、周辺の地図にもピンを出す（4.1）。`pinNote`はピンのカードの但し書きで、`note`が無ければ会場カードにも出す。
- **会場カードの日付**：全部の予定で同じ日付ならカードの上に1回だけ出す。同じ日付の予定が複数あるカード（A'のステージなど）は、日付ごとの折りたたみ（`.vc-day`。初めは閉じる）に分け、見出しに日付と、各予定の`shortTitle`を「・」で区切って出す。見出しと中の予定はひとつづきの面にし、実線で区切る。時間割の予定を押すと開いてその予定へ移る。どちらも各予定の枠には日付を出さない。
- **会場カードの「グッズへ」「マップへ」**（`goButtons`）：公式・連動企画・非公式のカードのリンクのボタンと同じ列の先頭に、同じ大きさで並べる（公演ごとにリンクが違うカードは、カードの一番下）。リンクは会場色、こちらは`--brand-gradient`で見分ける。行き先のないものは出さない。サイドバーのないgithub.ioでは出さない。
  - 「グッズへ」：`goods`のカードを開く（値は4.1の「グッズへ」と同じ）。
  - 「マップへ」：周辺の地図へ切り替え、`mapPin`のピン（無ければ`mapDisp`の先頭）をまん中に出してカードを開く。`mapPin`には、ほかの予定のピンの名前か、`"train"`（雪ミク電車の現在位置）も書ける。
- **列の並び**：会場列はすき間なくくっつけ、両端の列（`app.js`の`ends`が付ける`.is-first`・`.is-last`）だけ外側の角を丸める。会場見出しの上の角は全部の列で丸める。並べ替え・非表示で端が変わっても追従する。正時の線は会場の色（`--c-light`）で、スマホ（640px以下）では詰まって濃く見えるので薄める（`--hour-line`）。
- **会場見出し**：列の幅に関係なく2段で中央揃え。上段に頭文字、下段に会場名（文字の大きさは列幅から計算）。全体を会場の濃いめの色（`--head-bg`。`--c-light`に`--c-tint`を25%混ぜて少し薄めたもの）で塗り、下線は引かない。「公式」とは書かず、非公式の会場だけ頭文字の横に「非公式」を出し、上段いっぱいを斜線の地にする。
- **右に隠れた会場のボタン**（`.tt-more`・`app.js`の`updateCols`）：見出しの右端に、右に隠れた会場（見えている部分が列の半分未満）の数を出す。押すと切れている列が左端に来るまで送る（`showMore`）。隠れた会場がないときは出さない。
- **「非公式アプリ」の表示**（`.tt-unofficial`）：日付帯の右のボタンの左にいつも出す（文言は`config.js`の`site.subtitle`）。時間割の幅が350px以下では、日付と重ならないよう「（木）」を省く。
- **開場〜開演**：公式の予定は、本体（`.ev`）を開演から始め、その上に早朝待機と同じ点線の枠（`.ev-open`。上も線で閉じる）を置く。枠の「OPEN」の文字は、縮小して予定の時刻まで隠れたときか、枠に入りきらないときに隠す（`fitEvents`）。時刻まで隠れたときは、「映画館でも」のバッジを本体からこの枠の中へ出し、本体にタイトルが収まるようにする。非公式の予定は、本体を開場から始め、中に斜線の帯（`.ev__open`）を置く。
- **並べ替えモード**：右上の「並べ替え」ボタンで各会場列の左右移動・表示／非表示を切り替えられる（最低1列は残す）。設定は`localStorage`の`sm27-venue-pref`に保存し、更新ボタン実行時も維持する。
- **予定詳細・現在時刻**：時間割の予定タップで対応する会場カードへスクロールして強調表示（`.is-flash`）。開催期間中は現在時刻ライン（`.tt-now`）を1分ごとに更新する。URLハッシュ`#YYYY-MM-DD`で該当日に初期移動し、開催当日は現在時刻付近、それ以外（開催前など）は`data.js`の`defaultDay`（`2027-02-06`）を初期表示する。
- **起動時の最新確認**（枠の`refresh.js`）：オンラインかつ同一セッション初回（`sessionStorage`の`sm27-update-checked`）のみ`assets/js/config.js`を`cache: "no-cache"`で取得し、`updatedAt`が変わっていれば（「更新があります！」ダイアログ表示中・更新処理中でない場合）、全ファイル・版変更画像・Service Worker更新（`SM27_SYNC_CACHE`）を揃えてから自動でリロードする。

### 2.2 雪ミク電車の在線予測（`assets/js/train.js`・`assets/2027/data.js`・`calendar/train-view.js`）

- **データと共通計算**：年ごとのもの（運行期間（2026-11-21〜2027-03-21）、土日祝扱い日（`holidays`）、2027年公式ダイヤ（平日＝内回り循環、土日祝＝外回り循環）、路線図のピン`pins`（`theme`で共通の`.theme-*`を指定））は`assets/2027/data.js`の`train`、年に関係ないもの（全24停留場、SVG路線図座標（`LAYOUT`）、OSM停留場座標（`GEO`）、地下鉄乗継指定駅（`TRANSFER`）と、時刻表からの共通位置計算（`dayType`・`keypoints`・`locate`・`parseAt`））は`assets/js/train.js`に持つ。運行期間外は、カレンダーの`defaultDay`の12:45を表示する。カレンダー側（`train-view.js`：在線予測の路線図・駅名標・時刻ホイール）とマップ側（`map/map.js`：地図上の現在位置ピン）は、共通計算のみを共有し表示と運行外表現を役割ごとに分離している。
- **予測表示**：現在時刻（JST）または指定日時から走行キーポイントを生成し、停車中・走行中・始発前・終電後・運行期間外を判定する。SVG路線図上の電車マーカーと駅名標風ステータスを15秒ごとに更新する（画面に表示中のみ）。
- **操作**：日付選択、時刻ホイール（6〜22時、分は3周分ループして時へ繰り上げ／繰り下げ）、±30分ボタン、「いま」ボタンを備える。URLクエリ`?at=YYYY-MM-DDTHH:MM`で日時を固定表示できる。
- **公式運行ダイヤ画像**：発車時刻の折りたたみ内に、選んだ日付の平日・土日祝に応じて公式運行ダイヤ画像（`assets/2027/img/yukimiku_h.webp`・`assets/2027/img/yukimiku_y.webp`、出典：札幌市交通事業振興公社）を切り替えて表示する。
- **遅延生成**：起動負荷を下げるため、雪ミク電車の欄は`IntersectionObserver`で画面の600px手前に近づくまでDOMを生成しない（予定タップで下へ移動する際は`window.TT_TRAIN_ENSURE()`で先行生成する）。

### 2.3 イベント情報の更新

- カレンダーのイベント情報は`website/assets/2027/data.js`を編集する。
- `updatedAt`（最終更新日時）は`website/assets/js/config.js`の1か所だけに持ち、デプロイ時にワークフローが日本時間の現在時刻へ自動で書き換える（手で直さない）。

---

## 3. アプリの枠・ナビゲーション（`index.html`・`nav.js`）

トップページはアプリの枠で、サイドバー（狭い画面では画面下部のバー）で「カレンダー」「マップ」「グッズ」「運行情報」を切り替える。どれも別のページで、`iframe`で表示する。

- **公開先による制御**：`precache.js`の`SM27_SITE`が`"app"`・`"dev"`・`"file"`（パッケージ版。9.5）のときのみサイドバーと日付バーを表示する（枠とカレンダーの`html.has-nav`。カレンダーは`calendar/index.html`が付ける）。`"pages"`（github.io）ではサイドバーも日付バーも出さず、カレンダーだけを表示する（新しいドメインへの移行を促すため）。
- **カレンダーのiframe**：枠の`index.html`がインラインスクリプトで最初に`calendar/?embed=1`のiframe（`.app-home`）を作り、画面いっぱいに置く。サイドバーはその上に重なり、カレンダーの中でバーの分を空ける（バーの大きさは枠とカレンダーで共通の`nav.css`で同じに計算する）。安全な余白（`--safe-*`）は`embed.js`で枠からもらう。
- **URLの互換**：枠のURLの引数（`view`・`wish`を除く。`?at=`など）と`#日付`・`#train-live`をカレンダーのiframeへ渡す。`calendar/`を直接開いたときは、引数と`#`を持ったまま枠へ`location.replace`する。`goods/`・`map/`（`index.html`付きも）も同じく枠の`?view=goods`・`?view=map`へ移す（github.ioはサイドバーが無いので移さず、そのページだけで表示する）。3つとも`noindex`。
- **配置と操作**：iOSタブバー（Liquid Glass）風のバー（`util.js`の`glassBar`）。幅1024px以上は左サイドバーに縦配置（「市電いまどこ」はここだけに出し、下のバーでは隠す）、641〜1023pxの2カラムでは下部に横一列（日付バーと切り替えバーを半分ずつ）で、左カラムの下に配置し、右カラム（カレンダーの会場一覧、グッズ・運行情報の右の列）はバーの裏まで流す（グッズ・運行情報は`config.js`の`underBar`でiframeを下端まで広げ、向こうが左カラムを`--embed-nav-h`の分だけ上で止める）、640px以下はすりガラスで画面下部に重ねて配置する。日付バー（`.day-nav`）は、2カラムでは枠のサイドバーに、スマホではカレンダーの中（時間割の下端）に出す。
- **カレンダーとのやりとり**：`postMessage`（`sm27: "calendar"`）。枠側は`nav.js`の`SM27_HOME`（`send`：カレンダーの`ready`までは溜める、`on`：受け取り）。カレンダー→枠：`ready`（今の日）・`day`（今の日が変わった）・`refresh`（更新ボタン）・`goods`・`map`（会場カードの「グッズへ」「マップへ」。`nav.js`がグッズへ`card`、マップへ`pin`を送る）。枠→カレンダー：`hello`（聞き始めた。`ready`を送り直してもらう）・`day`（サイドバーの日付ボタン）・`train`（サイドバーの「市電いまどこ」）・`venue`（地図のピンの「カレンダーへ」）・`toast`（更新の吹き出し）・`refreshing`（更新中の見た目）。
- **iframe重ね表示**：カレンダー以外の項目は`iframe`（`.app-view`）でカレンダーの上に重ねて表示する。裏のカレンダーのiframeには`inert`を付与し、スクロール位置と拡大率を保持したまま戻れる。URLは`history.pushState`で`?view=map`等に変更し、ブラウザの戻る操作に対応する。
- **版の混在の読み込み直し**：前の版のService Workerがいるときに読み込み直すと、`index.html`だけ新しく`util.js`・`nav.js`などは古いものになることがある。そのときは`index.html`のインラインスクリプトが、新しいService Workerに替わる（`controllerchange`。前の版のままなら`update()`で確かめに行く）のを待って1回だけ読み込み直す（`sessionStorage`の`sm27-mixed`。正しく動いたら消す）。
- **`ready`の取りこぼし対策**：カレンダーのiframeは`nav.js`より先に作るので、`nav.js`が聞き始める前に`ready`が届くことがある。`nav.js`は聞き始めたら`hello`を送り、カレンダーは`ready`を送り直す。
- **埋め込み用パラメータ**：iframeのURLには`?embed=1`を付与する。カレンダー・グッズ・マップは`embed.js`で親からセーフエリア（`--safe-t/r/b/l`）と下部バー重なり高さ（`--embed-nav-h`）と枠内でのiframeの位置（`--frame-x/y`）を同期する。
  - **背景のぼかし**：`base.css`の`body::before`は`--frame-x/y`だけ左上へ広げ、PCの縦バーの裏（`.app-view`の背景）と位置・大きさをそろえる。地の色は`html`が持ち、`body`は透明にする（`html`に背景があると`body`の背景が`body::before`の上に塗られてぼかしが消えるため）。
  - **上の隙間**：2カラム以上は`base.css`の`--pad-t`（`--gap`と`--safe-t`の大きいほう。高さ500px以下は`--gap`の半分）に統一し、枠の縦バー・カレンダー・グッズ・マップの上端をそろえる（ステータスバーとの間に隙間を足さない）。
  - **下の隙間**：幅1024px以上（縦バー）では`--safe-b`を0にし、左右と同じ`--gap`にそろえる（iPadのホームバーは細いため）。
  - **右の列のスクロール**：2カラムの右の列（カレンダーの会場一覧`.main__inner`・グッズの一覧`.main`・運行情報の`.dl-right`）は、スクロールする枠を画面の上下の端まで広げ、上下の隙間は枠の中の余白（上は`scroll-padding-top`も）にする。スクロールした内容が左の列の上下の端で切れずに画面の端まで流れ、止まっているときの端は左の列とそろう。
  - **運行情報（外部URL）**：2カラム以上では親枠が上端からiframeを出し（親枠の上の余白は0）、`postMessage`の`padT`（`--pad-t`の実測値）で上の隙間を伝えて、向こうが空ける。ほかに`postMessage({ sm27: "embed", navH, theme, frame })`で下部バー高さ・テーマ設定・枠の中でのiframeのずれ（`frame`の`t/r/l`。向こうが背景のぼかしを枠にそろえる）を通知し（`sm27-theme`イベント時も再送）、親枠（`.app-view--ext`）側でセーフエリアを確保する。
- **Xの内蔵ブラウザ**：iPhone（UAの`Twitter for iPhone`）はステータスバーの下から表示するのに上の安全な余白（54px）も報告し、上が二重に空くので、`index.html`が`html.is-x-ios`を付けて`--safe-t`を0にする（中のiframeは`embed.js`で受け継ぐ）。ホーム画面に追加できないので、`pwa.js`は追加の手順の案内を出さない。Android（UAの`TwitterAndroid`）は、12.41では投稿のシートが下のバーに重なったが、12.46.1以降は下のバーがシートの上に出る。
- **Androidのアプリ内ブラウザ（WebView。UAの`; wv)`）の下のずれ**：Xの投稿のシートを上げ下げすると、ページの高さ（`innerHeight`・`100dvh`）も`resize`も変わらず、`bottom: 0`の要素（`.app-nav`）だけが上にずれる（上下いっぱいの要素はずれない）。そのままだとカレンダー・マップ・運行情報のiframeの中が気づけず、下のバーとずれる。`nav.js`が300msごとに`.app-nav`の実際の下端を測り、`innerHeight`とのずれを`--view-b`にし、`.app-home`・`.app-view`の下をその分縮める（スマホの下のバーのときだけ）。測った値は試験ページ`test_inapp/`で見られる。
- **引数の受け渡し（`pass`）**：枠のURLの指定クエリをiframeへ引き継ぐ（マップ：`at`、グッズ：`wish`）。`wish`は引き継ぎ後に枠のURLから除去する。
- **手元確認用URL（`localUrl`）**：`localhost`・`127.0.0.1`・tailscaleの`*.ts.net`（端末から手元のサーバーを開くとき）で開いた場合、運行情報は公開URLではなく手元の`/hokkaido_delay/website/?embed=1`を開く。
- **先読みとオフライン**：`preload: true`の項目（マップ・グッズ）は`load`後に`requestIdleCallback`で1つずつ裏で先読みする（`navigator.connection.saveData`が有効な場合は先読みしない）。運行情報は1分ごとの自動取得があるため、ポインタ接触・フォーカス時（`warm`）または選択時に読み込む。外部URLはオフライン時にiframeを作らず「オフラインのため、運行情報は表示できません。」と表示し、`online`イベントで復帰させる（`fillExt`）。
- **マップ⇄グッズ間の連携**：`nav.js`が`sm27: "booth"`の`postMessage`を中継する。相手iframeの読み込み完了（`ready`）前に届いたメッセージはキューに保持し、`hits`は最後の状態を保持して後発読み込み時にも反映する。
  - マップ→親→グッズ：`{ type: "booth", id }`→グッズへ切り替え、`{ type: "card", id }`を送信
  - マップ→親→カレンダー：`{ type: "calendar", letter }`（地図のピンのカード）→カレンダーへ切り替え、`SM27_HOME`で`{ type: "venue", letter }`を送信
  - グッズ→親→マップ：`{ type: "map", id }`→マップへ切り替え、`{ type: "pick", id, show: true }`を送信
  - グッズ→親→マップ：`{ type: "select", id }`→切り替えず、`{ type: "pick", id, show: false }`を送信
  - グッズ→親→マップ：`{ type: "hits", hits, active }`→検索・しぼり込み結果をマップへ伝達

---

## 4. マップ（`website/map/`）

会場周辺の地図と、ウイングベイ小樽・チ・カ・ホの会場マップを画面いっぱいに表示するページ（`website/map/index.html`）。データは`../assets/2027/data.js`、配色は`../assets/2027/theme.css`、データの整理は`../assets/js/catalog.js`、グッズと共通の部品は`base.css`から、埋め込み処理は`../assets/js/embed.js`を読み込む。`map.js`はグッズの`goods.js`と同じく、ページ1つ分の処理（グッズのページとのやりとり・マップの描画と操作）をまとめて持つ。

- **名前**：グッズとマップは別のページなので、CSSのクラス名・id・CSS変数に接頭辞を付けない（`base.css`の名前とだけ重ねない。ページの枠は`.shell`）。`base.css`にあるグッズ・マップの共通の部品はカレンダーと枠も読むので、その名前はカレンダー・枠の名前とも重ねない。JSのグローバル変数は`window`の既存の名前と重ならないよう、アプリ共通の`TT_`を付ける（`TT_GOODS`・`TT_CATALOG`・`TT_WISH`・`TT_RAIL`・`TT_CHIKA`・`TT_MAP_OFFLINE`・`TT_SYNC`）。

- **タブとハッシュ**：データに`osm`があれば先頭に「地図」タブを置き、初期表示にする。続けて`floors`の各フロアタブ（2027年は「ウイングベイ」「チ・カ・ホ」）を画面下端のガラスバーに並べる。`#map-○○`（地図は`#map-osm`）で該当タブ、`#booth-○○`で該当ブースを会場マップ上で表示する。
- **高さと配置**：`innerHeight`を`--app-h`に反映し、ページ全体はスクロールしない。PCは枠付き、スマホは画面端まで広げる（`?embed=1`時は下部バーの上または裏まで）。スマホで上端の安全域（`--safe-t`）がある場合は、ステータスバー裏に2層のグラデーションぼかし（`base.css`の`.top-blur--always`）を重ねる。

### 4.1 周辺の地図タブ（`osm`）

- **地図エンジンとスタイル**：OpenFreeMapのPositronベクタ地図をMapLibre GL（4.7.1、BSD-3、cdnjsからSRI付きでタブ表示時に遅延読み込み）で描画する。`loadStyle`で道路名（`highway-name-major`・`highway-name-minor`・`highway-name-path`）と丁目・街区の地名を除外し、残る地名を日本語優先（`coalesce(name:ja, name)`）に書き換える。
  - **配色**：`APPLE_PAINT`（ライト）／`APPLE_PAINT_DARK`（ダーク）でAppleマップ風に上書きし、OSの`prefers-color-scheme`変更にも`applyOsmTheme`で動的に追従する。
  - **足した層・減らした看板**：学校・大学の敷地はPositronに層がないので、`landuse`の`school`・`university`・`college`・`kindergarten`・`education`（北大は`landuse=education`）を塗る層`landuse_school`を足す。道路番号の看板（`highway-shield-non-us`）は高速道路（`motorway`）と1〜2桁の国道（`trunk`かつ`ref_length`が2以下）だけにする。
  - **回転**：二本指だけ（マウスの右ドラッグ・キーボードでは回さない）、傾きは無効。「全体」で北が上に戻る。雪ミク電車の進行方向の▲は、地図の回転（bearing）を引いて向ける。
- **会場ピン**：`calendar.events`の`mapDisp`（`{ 名前: [緯度, 経度] }`。1つの会場に地点が複数あれば並べる）に、その予定の会場記号（`letter`）と列色（`theme`）のしずく型ピンを配置する。`mapDisp`の無い予定（雪ミク電車）はピンを出さない。道外の地点はピンだけ立て、会場カードには書かない。
  - **情報カード（`pinCard`）**：ピンを押すと、上に予定の名前（`title`）・場所（`mapDisp`の名前。小さく）・日付・時間とボタンの小さなカードを出す。地図だけのピンは、`mapDisp`の名前を見出しにする。開くのは1つだけで、もう一度押すか地図を押すと閉じる。地図の端で切れるときは、収まるまで地図を動かす。
    - 見た目はカレンダーの予定の枠（`.ev`）に合わせる。公式と地図だけのピンは会場色のグラデーションに白抜き文字、非公式は斜めストライプの縁に「非公式」のラベル。
    - ミクナビがある場所（`mikunavi: true`）は、一番上に「ミクナビチェックイン」のチップを出す。2027年はLumiere・大倉山・雪まつり資料館・新千歳空港。
    - 名前と日時は予定から取る。地点だけ違うときは、`mapDisp`の3つ目に上書き（`{ title, from, end }`など）か`{ session: 公演のid }`（その公演の名前と時間だけ出す）を書く。仮の終演（`tentative: "end"`）は出さない。
    - 「カレンダーへ」：予定と連動企画のピンに出し、カレンダーの会場カード（`venue-○○`）へ移る。地図だけのピンには出さない。
    - 「グッズへ」：予定に`goods`（`official`・`live`・`popup`・`food-○○`・ブースの番号）があるときだけ出し、グッズのページの`booth-○○`のカードへ移る。コラボメニュー（`food-○○`）は「メニューへ」と出す（会場カードも同じ）。2027年はウイングベイ小樽・Zepp Sapporo・チ・カ・ホ（E1）・HMV・AOAO SAPPORO。
  - **2027年のピン**：Aウイングベイ小樽・B Zepp Sapporo・B'ライブビューイングの7劇場（札幌・小樽・豊洲・お台場・名古屋・なんば・博多）・C SYNC north・Dさっぽろ雪まつり2か所（雪ミク雪像の大通会場11丁目・ゴールデンカムイ×雪ミクの7丁目 HBC広場）・Eチ・カ・ホ2か所（北3条交差点広場（西）・憩いの空間（北1東））・G雪ミク スカイタウン（新千歳空港。初期表示の範囲の外）・H HMV（札幌ステラプレイス・渋谷・西宮）・J北大クラーク会館・Kアイビー・プラザ（苫小牧。初期表示の範囲の外）。
  - **連動企画のピン**：`calendar.collabs`の`mapDisp`から、横長のピン（文字は`letter`）を出す。2027年は「連動」＝AOAO SAPPORO・TNOC THE CAFE SAPPORO T4、「\*27」（雪ミクの連動企画ではない、同時期のミク関連の企画）＝ラウンドワンの札幌市内3店舗（出さないもの：地下鉄謎解きスタンプラリーは場所が未発表、ウイングベイ小樽コラボフェアはAのピンと同じ場所、ショート動画投稿キャンペーンはオンライン）。
  - **地図だけのピン（`map.osm.pins`）**：カレンダーと会場カードに載せない場所。`letter`・`theme`・`mapDisp`・`start`・`end`の書き方は予定と同じで、`pinNote`はカードの時間の下に小さく出す但し書き。会場ピンの後ろに出る。`wide: true`で横長のピンになる。2027年は「ナビ」（横長）＝ミクナビ、大倉山ジャンプ競技場のミュージアムショップ・さっぽろ雪まつり資料館も「ナビ」（横長）のチェックイン（ポールタウンのLumiere）。
  - **初期表示範囲（`bbox`）**：札幌市部で、小樽のピンは移動すると見える。
- **路線図（`map/rail.js`）**：JR北海道（快速エアポート）・JR千歳線・札幌市営地下鉄（南北線・東西線・東豊線）・札幌市電を、道路の上・地名の下のレイヤーに重ねて路線名を線沿いに表示する（`addRail`）。JRは白い破線入りで、OSMの複線自動処理では途切れや重なりが出たため`tools/rail-editor.html`で手描きしている。色は南北線・東西線・市電がOSMの`colour`、東豊線は青系、JRは独自に決めた緑（`#2cb431`）。地下鉄は1路線1本、市電は複線の内回り・外回りの2本の輪。駅（`stations`）はOSMの駅を線上のいちばん近い点へ寄せた座標で、Appleマップ風に路線の色の点に白いふち（拡大率11から）、駅名は紺がかった灰色で拡大率13から出す。市電の停留場は上下の2点の中点を寄せた1点。`rail-editor.html`で線を動かしても駅は追従しないので、線を直したら駅を寄せ直す。
- **地下街（`map/chika.js`）**：札幌駅〜大通〜すすきのの地下街・地下通路（チ・カ・ホ、ポールタウン、オーロラタウン、北一条地下道、札幌駅前の地下通路、アピアなど）を、拡大率14から不透明な薄い赤（`#f9cdc8`）で、路線・地名の下に出す（`addChika`）。データは2つを同じ色で重ねる。透かすと重なりが濃くなるので不透明にしている。
  - **`plateau`**：3D都市モデル（Project PLATEAU）札幌市（2020年度、作成2021-03）の地下街モデル（CityGML v4の`udx/ubld/64414278_ubld_6697_op.gml`）の床（`FloorSurface`）を真上から見て1つにした形（`tools/plateau-chika.py`）。範囲はチ・カ・ホの大通〜北2条あたり・ポールタウン・大通の地下（創成川の手前まで）。札幌市のPLATEAUは2020年度だけ。
  - **`lines`・`areas`**：OSM（ODbL）の地下（`layer`・`level`が負）の歩行者の道（`footway`・`pedestrian`・`corridor`）を帯（拡大率に合わせて実際の幅くらい）、地下の`shop=mall`を面にしたもの。PLATEAUの範囲の外（チ・カ・ホの北3条〜札幌駅、札幌駅前の地下、北一条地下道、バスセンター前方面）と、2020年度より後の変化はこちらで補う。
  - **出典**：地図の出典（`AttributionControl`の`customAttribution`）とREADMEに書く。地下道地図サイト（Gnome）・Appleマップ・Yahoo!マップの地下街は、再利用の許諾がない・商用の地図データなので使わない。
- **雪ミク電車マーカー（`trainMarker`）**：`assets/2027/data.js`の`train`時刻表と`assets/js/train.js`の`GEO`座標から現在位置を予測し、15秒ごとに更新する（`?at=`対応）。運行中はインディゴの丸・市電アイコン・進行方向の▲と「雪ミク電車はこのあたりを走行中」のラベルを表示する。期間外・始発前・終電後は車庫の位置（`43.030444, 141.336342`）に「雪ミク電車はお休み中」を表示する。
- **操作ボタン・出典**：マップ下の帯（`.osmtools`）に「保存・現在地・－・全体・＋」を並べる。現在地は隠した`GeolocateControl`を`trigger`で制御し、追尾開始前に`getCurrentPosition`で位置を取得して保存範囲（`map/tiles.js`）の外なら確認ダイアログを出す。出典（MapLibre・OpenFreeMap・OpenMapTiles・OpenStreetMap）は左上に「i」で畳んで配置する。帯と下部バーに隠れる領域は`setPadding`で中心から外す。
- **オフラインと復帰**：初回読み込み時にMapLibreまたはスタイルを取得できない場合は「オフラインのため、地図は表示できません。」を表示し、`online`イベントで再構築する。オフライン中に204（空）で返ったタイルも、`online`復帰時にベクタソースを再設定して読み直す。サイトに`Referrer-Policy: no-referrer`は付けない。

### 4.2 地図のオフライン保存（`map/offline.js`・`map/tiles.js`）

- **保存対象**：`map/tiles.js`の`MAP_TILES`（拡大率14のタイル群。小樽〜札幌〜新千歳〜苫小牧の帯、`tools/map-tiles-editor.html`で選択）と、その親タイル（拡大率0〜13）のみを`sm27-map`キャッシュに保存する。対象外タイルは見ても保存せず、一覧から外したタイルはService Worker切り替え時に削除する。保存範囲の外周は地図上に薄い灰色の線で描く（`addCacheRange`）。
- **キャッシュ鍵と更新方針**：タイルはセットと版を外した`/tiles/z/x/y.pbf`を鍵にして保存し、地図データの版が変わっても保存済みをそのまま使う。タイル一覧（TileJSON）のURLはOpenFreeMapの`planet`／`backup_planet`切り替えに対応するためスタイルから動的に読む。スタイル・タイル一覧・タイルの再取得は「地図の保存」の「地図を更新」のみで行い、アプリの更新ボタンでは取り直さない。
- **設定画面（`dialog.mapset`）**：マップ下の帯の「保存」ボタンから開く。以下の機能を持つ。
  - 見た範囲の自動保存のオン／オフ（既定オン。設定は`sm27-map`内の`https://tiles.openfreemap.org/.sm27/settings`にJSON保存し`sw.js`と共有）
  - まとめてダウンロード（6並列。1枚1秒超過`TILE_TIMEOUT`または全体1分超過`JOB_TIMEOUT`で中断し、取得済み分は保持）
  - 全タイルが最新版で揃うと「地図を更新」に変化（版が同じなら再取得せず「地図データは最新です」と表示）
  - 保存済み枚数・容量、内訳バー（ダウンロード・自動保存・古い版・未保存。タイルの`x-sm27-src`・`x-sm27-ver`ヘッダで判別）、地図データ日付、最終ダウンロード日時、保存した地図の削除

### 4.3 会場マップ（SVG）

- **描画**：公式画像を使わず、データ上の位置関係から自前のSVGで描く。床は売り場（`areas`）の四角、壁は`lines`の線で描き、画像は`images`で置ける（重なり順は「5.3」の`lines`・`images`を参照）。例外として、ウイングベイ2Fの床（`assets/2027/img/wingbay2F.svg`）は、公式のフロアマップのPDFから2Fを切り抜いてロゴを除いたものを使う（出典：https://wingbay-otaru.co.jp/floor/ ）。SVG形式の`images`は拡大回転時の再ラスタライズ負荷を抑えるため、初回読み込み時に裏でオフスクリーン`<canvas>`の軽量PNG（`blob:`URL）を用意しておき、ピンチ・回転・アニメーション中のみ差し替え、静止時は元のベクターSVGで高画質表示を保つ（`prepareSvgImages`・`setSvgRaster`）。ブースの色は「販売（ピンク）＞展示・体験（紫）＞配布・特典（オレンジ）」の優先順で決め、公式物販は金、主催展示は斜線とする（`base.css`のテーマ色を共用）。
- **広さ**：周辺の地図と同じく枠いっぱい（スマホは画面の上端からカレンダーの下のバーの裏まで）に広げ、下の帯（ボタン・タブ）はマップの上に浮かべる。帯・下のバー・安全域で隠れる分は`.map`のpaddingにとり（帯の高さは`map.js`が`--tools-h`に入れる）、1倍・まん中はその内側で決める（`readPad`。paddingは大きさが変わったときだけ読む）。
- **操作**：枠に収まる大きさを1倍とし、最大10倍まで拡大可能。
  - **マウス**：ホイールでカーソル中心に拡大縮小、ドラッグで移動。
  - **タッチ**：二本指で拡大縮小と回転（指の間のマップの位置が指についてくる。回転は指の向きが12度（`SNAP`）変わってから始める）、1本指は`touch-action: none`で斜め移動と慣性スクロールを自前実装する。
  - **動かせる範囲**：拡大率に関係なく動かせるよう、台（`.canvas`）のまわりに見えている範囲の0.75倍（`SLACK`）の余白をとってスクロールの範囲にする（`.pan`。端まで動かしてもマップが少し残る）。開いたときは、マップをまん中に置く。
  - **「全体」**：いつでも押せ、回した向き・傾き・拡大・位置を、開いたときの向き（`wantRot`）の全体表示に0.45秒（`FIT`）のイージングで戻す（`fitAll`。角度は近いほうへ回し、途中で45度を超えれば文字が立ち直る。ほかの操作を始めると止まる）（周辺の地図では北を上に戻す）。
- **3段階の詳細表示**：画面上のブース幅に応じて、44px未満は番号のみ、44px以上は番号＋短縮名（2行まで）、140px以上（マップ1単位2.4px以上）はカード縮小版（会社名・最大4品の品名と価格・展示・配布）を表示する。見えない段階の要素は`content-visibility: hidden`等でレイアウト負荷を抑える。一覧（`booths`）に無いブース（マップだけ先に発表されたとき）は、どの倍率でも番号だけを出し、大きくもせず、押せない（`.is-bare`。移る先のカードが無いため）。中のブースが一覧に無い売り場も、中身の段階で消さない。
- **拡大時のブース拡張（`grownOf`）**：ブース名以上が表示される倍率では、通路に面した辺を縦横12単位（`GROW`）広げて見やすくする（隣接ブースと接する辺は広げない。両側が通路なら右・下へ寄せる）。通路幅が16単位（`AISLE`）未満になる等の異常は手元実行時に`[map]`警告を出す。
- **90度回転（`turned`）**：右上の「回転」ボタンで右へ90度ずつ回転（状態は保存しない）。フロアを開いたときは、フロアのデータの`turn`（右へ90度回す回数。ウイングベイは2で、5番街2F 物販エリアが上）だけ回し、そのうえで見えている範囲が横長ならマップも横長、縦長なら縦長になるよう、必要ならもう90度回しておく（`wantRot`・`autoRot`。端末を回したときなど、開いたあとの大きさの変化では向きを変えない）。SVG全体を回さず座標データを回転して再描画するため文字は正立を保つ。0.375秒（`TURN`）のアニメーション中は文字を消し、回転後に表示する。見えている領域に横書きで収まらない売り場名は縦書きまたは1行横書きへ自動調整し、矢印記号も回転に合わせる。
- **二本指の回転（`twist`）**：回した角度を「90度ずつ（`rot`）＋残り（`tilt`、±45度）」に分け、`rot`は上の`turned`で座標を回して描き、`tilt`は絵の板（`.plate`）をCSSで傾ける（文字も一緒に傾く）。残りが45度を超えると`rot`を進めて描き直し、文字がその向きで立ち直る（45度付近で描き直しをくり返さないよう、切り替えは48度（`TWIST`））。
  - **途中の描き直し**：前の絵を消さず、隠して（`.stash`）指を全部離すまで残す（指を置いた要素を消すと、その指の`touchmove`がマップに届かず回転が止まるため）。
  - **大きさと位置**：台（`.canvas`）は傾けた板が収まる大きさにしてスクロールの範囲とし、1倍はその四角が見えている範囲に収まる大きさ（`fitOf`）。位置の計算は、回す前のフロアのまん中からの座標（`toMap`・`toScreen`）で行う。
  - **傾きを戻す**：傾いているときの「回転」ボタンは、まず傾きを戻す（`straighten`）。フロアを開き直すと傾きは0に戻る。
  - **動いている間**：二本指のピンチ中および`fitAll`・`straighten`のアニメーション中は、台やスクロール位置・詳細段階（`is-named`・`is-detail`）を触らず、板の大きさと`--u`を開始時の値のまま固定して`transform`（`translate3d`・`rotate`・`scale`）と`will-change: transform`（`.is-pinching`）だけでGPU合成し、完了時にサイズ・スクロール・詳細段階を確定する（毎フレームのレイアウト再計算や詳細切り替えによるスパイクを防ぐ）。
- **開いたときと準備中表示**：どの画面幅でも1倍（全体）でまん中に置く（開いた直後に枠の大きさが変わっても、利用者が動かすまで`anchored`でまん中を保つ）。フロアデータに`pending`がある場合はSVGをぼかして中央に文言を重ねる（2027年ウイングベイは「準備中」）。非表示時（幅0）は計測せず、`ResizeObserver`で表示サイズ確定後に初期化する。

---

## 5. グッズ・ほしいものリスト（`website/goods/`）

グッズを売り場（公式物販・企業ブース・ライブ物販・HMVポップアップ・売り場の記載なし）ごとに整理し、検索・しぼり込みとほしいものリストを提供するページ（`website/goods/index.html`）。

### 5.1 レイアウトと一覧（`goods.js`・`assets/js/catalog.js`・`goods.css`）

- **分担**：`catalog.js`（`window.TT_CATALOG(D)`）は年のデータを売り場・ブースごとに分け、タグ・検索の正規化・売り場の名前とデータの書き写しの確認（手元だけ。`[data]`警告）を持つ。グッズ・ほしいものリスト・マップが共通で使い、画面は作らない。品の行・カードはグッズの`goods.js`が作る。
- **レイアウト**：幅641px以上で2カラム（左：ほしいものリスト常時表示、右：一覧）、640px以下は一覧のみ（ほしいものリストは右下の浮かぶボタン`.wishfab`からdialogで開く。上端の安全域`--safe-t`がある場合はステータスバー裏に2層のグラデーションぼかし（`base.css`の`.top-blur`）を重ねる）。2カラムの持ち手は`util.js`の`splitter`と`base.css`の`.split`を使用（カレンダーと共通。初期40%、左300px・右320px下限、`localStorage`の`sm27-goods-wish-w`に保存。ドラッグ中は一覧のカードを`.is-frozen`で止める）。タッチ時は`touchPan`で左右独立スクロールに対応。
- **しぼり込み・検索**：上部に検索欄と売り場ボタン（すべて・公式物販・企業ブース・ライブ物販・HMVポップ、各件数付き。幅が足りないときは名前を2行に折り返す）を置く。検索は`NFKC`正規化・小文字化・カタカナ→ひらがな統一・空白と中黒除去を行い、品名・会社名・ブース名を対象にする。検索・しぼり込み中は該当カードを自動展開（`data-auto`）し、解除時は自動展開したカードのみ閉じる。該当ブース一覧は`hits`としてマップへ送る。
- **カード開閉**：各カードは`details.fold`。既定は閉じているが、ライブ物販は`live.open === true`のとき初期展開する。カード見出しのブース番号ボタンを押すと開閉せずマップへ移動する。カードを手動で開いたときは、ページを切り替えずマップ側で該当ブースを選択状態にする。
- **タグと並び順**：タグ（`.tag`）は品名の前に`TAG_ORDER`（`catalog.js`）の順（限定＞企業＞公式＞売り場（データの`places`に書いた順。27年はHMVPOP限定＞小樽＞チカホ＞HMV＞空港＞ライブ会場）＞先行＞受注＞予約）で並べる。情報元タグ（「公式」「企業」）は企業ブースの品にのみ付与する。その節自体の売り場タグ（ライブ物販の「ライブ会場」など）は省略する。カード内の品もこのタグ順で先頭に寄せる。品名はリンクにせず、情報元へはカードのリンク列から遷移する。
- **フッター**：データ更新日（`updated`）、非公式・問い合わせ・免責、出典（`sources`・`notices`の`maker`・公式の会場マップ）を表示する。公式の会場マップは、予定の`links`のうち`map`（マップでの名前）を書いたもので、予定と同じ`id`のフロアの会場マップの左上の「i」にも、画像の出典の前に出す。

### 5.2 ほしいものリスト（`wishlist.js`・`wishlist.css`）

- **CSSの順**：`wishlist.css`は`goods.css`より先に読む（2カラムの左の列`.side-wish`が`.wishlist`を上書きし、品の行の♡`.item--wish`が`.item`を上書きするため。品の行の♡とタグは`goods.css`にある）。
- **保存と同期**：品の行の左端の♡（`.wish`）で追加／削除する。年ごとに`localStorage`の`sm27-wish-{year}`へ`{ id: 個数 }`形式で保存し、別タブ・iframe間は`storage`イベントで同期する。データから消えた`id`は読み込み時に除外する。リストの「−」は0まで減らせて（0の品もリストに残る）、外すのは品の左端のゴミ箱ボタンか♡。共有リンクでは0個を`.0`と書く。
- **表示・設定**：まとめ方（タグ／ブース、`sm27-wish-group`、既定：ブース）、並び順（値段／ブース、`sm27-wish-sort`、既定：値段）、タグ表示オン／オフ（`sm27-wish-tags`、既定：オン）、全画面表示（保存しない）を「設定・保存」メニュー内に持つ。価格未定の品は合計金額に含めず件数を注記する。
- **共有リンク**：枠のURL形式`…/?view=goods&wish=id.個数,…`（1個は`.個数`省略）を生成してコピーできる。リンクを開いた際、現在のリストが空なら即取り込み、空でなければプレビュー付きdialogで「今のリストに合わせる（多い方の個数）／置き換える／読み込まない」を選択させる。取り込み後、URLから`wish`を消す。
- **PDF・印刷**：印刷用テーブル（`#wishPrint`）のみを`@media print`で出力する。印刷時のみ`document.title`を「ほしいものリスト_イベント名」へ一時変更する。右上には共有リンクとQRコード（`qrcode-generator` 1.4.4、MIT、cdnjsからSRI付きでリスト表示時に読み込み、3秒タイムアウト時はQRなしで印刷）を載せる。
- **画像で保存**：印刷用テーブルを画面外にA4幅（`.wishprint.is-capture`）で描画し、`html2canvas`（1.4.1、MIT、cdnjsからSRI付き）で2倍解像度のPNG dataURLを生成して重ね表示する（記号重なり防止のため表内は`font-feature-settings: "palt"`と字間を外す）。スマホでは長押し保存、PC（`pointer: fine`）ではダウンロードボタンも表示する。

### 5.2a グッズガチャ（`website/goods/gacha/`）

[gachaSpec.md](gachaSpec.md)に分けた（目的・決めた理由・未決事項は[goodsGachaPlan.md](goodsGachaPlan.md)）。

### 5.3 グッズ・マップのデータ構造と更新手順

- **ファイル**：`website/assets/2027/data.js`（`window.TT_YEAR`の`map`・`goods`セクション。グッズ・マップとも直接読む）。前年の見本`data-2026fix.js`は`archive/goods/`に移し、公開しない（`?year=`による読み分けはやめた）。
- **主要フィールド**（`goods`・`map`配下）：
  - 複数の売り場で売る品は、1件のまま書く：`booth`はブースの番号1つか配列で、`floor`と併記できる。一覧は`floor`の売り場と各ブースのカードに出し（♡は連動）、「すべて」の点数とほしいものリストでは1件。リストの売り場は`floor`を優先し、無ければ最初のブース
  - `goods.items`：`id`・`name`・`maker`・`booth`・`places`（`wingbay`/`chikaho`/`hmv`/`skytown`/`live`）・`floor`（ブースの無い売り場。`"official"`＝公式物販、`"live"`＝ライブ物販、`"popup"`＝会場の外のポップアップ）・`src`（省略時は`["official"]`）・`price`（税込）・`unit`・`note`・`url`（現在リンク未使用だがデータ保持）・`img`（グッズガチャのカードの画像。画像ファイルは持たず、端末で公式サイトから取得する。個別画像は`{ url }`、集合画像は`{ src: goods.imageSources のキー, uv: [u0, v0, u1, v1] }`（元画像に対する0〜1の切り抜き）。個別画像でも切り抜くときは`uv`を併記できる。座標は`tools/gacha-editor.html`で作る）
  - `goods.imageSources`：集合画像の一覧（キー→`{ url, size: [幅, 高さ] }`）。品の`img.src`が指す（`hmv-popup-goods`：HMVのポップアップのオリジナルグッズ3品）
  - `event`（予定の`id`）：売り場・ブース・物販の説明は、カレンダーの予定と同じことを書かずに予定を指す（`catalog.js`。指した予定が無ければ手元でコンソールに警告）。`map.spots`は、マップで押したときにその予定の会場カード（カレンダー）へ移る。`goods.booths`は`notes`の先頭に日時（`whenOf`。日付は3日以上続けば「初日〜最終日」、ほかは「・」、時間未発表の`allDay`は「時間未発表」）、`goods.live`は先頭に「会場：（`place`）（日付）」、`goods.popup`は予定の`links`を先に出し、`goods.notices`は`url`の代わりに予定の最初のリンク
  - 免責文：カレンダーは`event.disclaimer`の後ろに、非公式（`official: false`）の予定の`title`を並べる
  - `goods.places`・`goods.placeEvents`：売り場の名前（タグ）。書いた順がタグとカードの中の品の並び順。`placeEvents`（売り場→予定の`id`）で、売り場のタグをその予定の色（`theme`）にする
  - `goods.popup`：会場の外のポップアップのカード（`event`・`tabLabel`・`title`・`lines`・`links`・`open`）。品は`goods.items`に`floor: "popup"`・`places: []`で入れる
  - `goods.onSite`：会場で売る売り場（`places`のキー）。ここにある売り場の品を販売として出し、ほかの売り場だけの品はブースの展示・体験として出す
  - `goods.looseLead`：「売り場の記載がないグッズ」のカードの説明
  - `goods.notices`：情報元（`kind`: `"official"` / `"maker"`、`booth`、`label`、`url`（または`event`）、`date`）
  - `goods.booths`：出展ブース（ガチャコーナー`g1`/`g2`、ねんどろいど引換所`n1`を含む）。`no`・`event`・`name`・`short`・`org`・`more`（品名・価格未掲載の紹介品）・`shows`・`gifts`・`notes`・`links`
  - `goods.live`：ライブ物販の説明（`event`・`title`・`lines`・`notices`（情報元の`id`。`links`より先に出す）・`links`・`open`）
  - `map.osm`：周辺の地図タブ設定（`label`・`bbox`・`pins`（地図だけのピン））。会場のピンは`calendar.events`・`calendar.collabs`の`mapDisp`（4.1）
  - `map.floors`：フロアタブ（`id`・`label`・`sub`・`pending`・`bg`（地の色。マップの台`.map`の地にも使う。無ければ`map.css`の色）・`turn`（開いたときに右へ90度回す回数。エディタでは変えない）・`view`・`tile`・`areas`・`lines`・`images`・`booths`・`groups`（エディタ用））
  - `lines`：壁（省略可）。`points`（`[x, y]`の並びを順に結ぶ）・`width`（太さ。マップの単位、省略時5）・`closed`（最後の点から最初の点へも結ぶ）・`arc`（点を3つにして、始点・通る点・終点を通る円弧にする。3点が一直線なら折れ線）・`under`（売り場の下に描く）・`accent`（ピンク。画像の拡大した部分を示す枠や線）・`color`（線の色。`accent`より優先）・`fill`（閉じた壁の中の色）。色はCSSの色の値1つで塗るだけ（模様・フィルタは使わない）。ふつうは売り場の上・ブースの下に描き、押せない。マップを回すと一緒に回る
  - `images`：画像（省略可）。`src`（`website/`からのパス）・`x`・`y`・`w`・`h`（この四角いっぱいに描く）・`under`（売り場の下に描く）・`alt`（読み上げる説明。無ければ飾り）・`credit`と`source`（出典の文言とURL。マップの左上に「i」だけに畳んで置き、押すとリンクが開く。周辺の地図の出典と同じ形）。ふつうは売り場の上・壁の下に描き、押せない。マップを回すと絵ごと回る。使う画像は`precache.js`の`PRECACHE_IMAGES`に足す（エディタが無いものを警告する）
  - `booths`（フロアの中）：ブースの番号→`[x, y]`。大きさはフロアの`tile`。そのブースだけ大きさを変えるときは`[x, y, 幅, 高さ]`、傾けるときは`[x, y, 幅, 高さ, 角度]`（四角の中心で右回りの度。番号・ブース名・中身も一緒に傾き、ブース名が出る拡大でも大きくしない）
  - `spots`：マップで押せる売り場・設備（`title`と、`event`（押すとカレンダーの会場カードへ）か`booths`（押すとグッズのブースのカードへ））。`official`（公式物販）の`lead`は、グッズのページの公式物販のカードの説明
- **2027年データ作成手順**：
  1. `archive/goods/data-2026fix.js`（前年のデータ）を見本に、`assets/2027/data.js`の`goods`へ`items`・`booths`を追加する。
  2. 公式グッズ一覧を正として`goods.items`を作成し、企業のお品書きが出たら`notices`へ追加して`src`を付与する（1品1行）。
  3. 公式の出展ブース一覧と販売元を突き合わせて`booth`を割り当て、紹介文は書き写さず事実のみ短くまとめる。
  4. `floors`の区画・座標を入れ、`tools/map-editor.html`で配置を整える。
  5. 手元（`localhost`・`127.0.0.1`）で`map/`を開き、開発者コンソールに`[data]`警告（`catalog.js`。`id`重複・ブース割り当て漏れ・`floor`の値・マップと一覧のずれ）と`[map]`警告（`map.js`。通路幅不足など）が出ないことを確認する。

---

## 6. PWA・キャッシュ・更新

PWA（インストールとオフライン保存）は新しいドメイン（Vercel）と手元のみで有効にし、github.ioでは無効化している。

### 6.1 キャッシュ構成（`precache.js`・`sw.js`）

|キャッシュ名|対象|方針|バージョン更新・更新ボタン時|
|---|---|---|---|
|`sm27-{VERSION}`|アプリ本体（HTML・CSS・JS・manifest。`PRECACHE`および`PRECACHE_GOODS`）|stale-while-revalidate。クエリを外したURLで保存（`cache.put`完了を待つ）。取得から3分以内（`Date`ヘッダ判定）は裏で再取得しない。`.webmanifest`のみネットワーク優先|`VERSION`更新時は旧版削除（installは旧版の取得から3分以内の応答を写して使い、それ以外は`no-cache`で取得する。旧版がない初回のinstallは`force-cache`でHTTPキャッシュから写し、古い応答は開いたときに3分のルールで取り直す）。更新ボタンの取得で最新に置き換わる|
|`sm27-img`|画像（`PRECACHE_IMAGES`の`{ パス: 版 }`）。URLに`?v=版`を付けた鍵で保存|版が変わらない限り再取得しない。取得は条件付き（`no-cache`）で、初回表示で読んだ画像は304で済ませる。画像を差し替えたら該当行の版を上げる|残す（更新ボタンでは版が変わった画像のみ再取得）|
|`sm27-fonts`|Google Fonts（見出し用`Dela Gothic One`のみ。本文は端末フォント）|キャッシュ優先|残す|
|`sm27-lib`|cdnjsライブラリ（`qrcode-generator`・`html2canvas`・`maplibre-gl`）|URLに版が含まれるためキャッシュにあれば再取得しない（CORS応答のみ保存）|残す|
|`sm27-map`|OpenFreeMapのスタイル・タイル一覧・対象タイル・フォント・スプライト|キャッシュ優先。オフラインで未保存のタイル・フォントは204を返す。更新は「地図の保存」からのみ|残す|

- **PWA対象外**：`website/test_`で始まる試験フォルダはService Workerで横取りしない。
- **ページ要求とリロード**：ページはフォルダのURL（`./`・`calendar/`・`goods/`・`map/`）で保存し、`navigate`要求はそのキャッシュを返す（iframe含む。`index.html`付きのURLで開いてもフォルダのURLの保存分を使う）。新しいドメインでは`website/vercel.json`で`/index.html`を`/`に転送する（そのため`index.html`のURLでは保存しない。`vercel.json`はgithub.io・パッケージ版には入れない）。`Ctrl+R`等の`no-cache`リロードはオンラインなら最新を取得してキャッシュ更新し、オフラインなら保存済みを返す。更新ボタンなど`navigate`以外の`no-cache`取得はオフライン時に失敗させる。
- **ファイル追加・削除時の必須手順**：`website/precache.js`を更新し、`website/sw.js`の`VERSION`を上げる。

### 6.2 更新ボタン（`refresh.js`の`hardRefresh`）

ボタンはカレンダーの時間割の右上にあり、押すとカレンダーが枠に`refresh`を送る。処理はアプリ全体にかかるので枠の`refresh.js`で行い、吹き出し（進捗・結果）はボタンのそばに出すためカレンダーに`toast`で頼む。

1. 最新の`precache.js`を`cache: "no-cache"`で取得・評価し、最新のコード一覧と画像版一覧を得る。
2. コード一覧（フォルダURLはクエリを外して条件付き304取得に寄せる）と、版が変わった画像のみをネットワークから取得し、進捗を吹き出しに表示する。1件でも失敗したら何も消さず中断する（オフライン時に真っ白にならないようにするため）。
3. すべて成功したら、Service Workerの`update()`でsw.jsを確かめ、新しい版に替わる（activated）のを待つ。2の取得はService Workerを通って`sm27-{VERSION}`を最新にしているので、キャッシュは消さない（消すと読み込み直しと再登録で同じファイルを取り直す）。途中でService Workerが新しい版に切り替わった場合のみ、新しいキャッシュに旧版の3分以内の応答が残らないようコード一覧をもう一度条件付き取得（`no-cache`）する。
   - **グッズガチャの例外**：`goods/gacha/`は`PRECACHE`に無く2で取り直さないので、`sm27-{VERSION}`に入っている分だけを消し、次に開いたときに最新を取得させる（`goods/gacha/three.js`も含む）。
   - **Service Workerがページを制御していないとき**だけ、`sm27-fonts`・`sm27-lib`・`sm27-img`・`sm27-map`以外のキャッシュを削除し、Service Workerを登録解除する（github.ioでは`sm27-`キャッシュと自ページの登録のみ削除し、同じオリジンの運行情報には触れない）。
4. `localStorage`の`sm27-install-dismissed`・`sm27-board-w`・`sm27-goods-wish-w`をリセットする（`sm27-venue-pref`やほしいものリストは保持）。`config.js`の`updatedAt`が変わっていたときのみ`sm27-reinstall-dismissed`もリセットする。
5. `sessionStorage`に`sm27-refreshed`を残してリロードし、再読み込み後に「更新に成功しました！」を表示する（カレンダーの`ready`を待って送る）。カレンダーの描画完了前は`html:not(.is-ready) .main`で空枠を隠す。

### 6.3 インストール案内とgithub.ioからの引っ越し（`pwa.js`・`tools/sw-pages.js`）

- **新しい内容の知らせ**：`sw.js`が裏で取り直した同じオリジンのファイルが保存済みと違っていたら（ETagが同じなら同じとみなし、それ以外は中身を比べる）、取り直しがすべて終わったところで枠のページに`sm27-updated`を送る。途中で送ると、読み込み直したときに古いファイルが混ざるため。
  - **出すとき**：`pwa.js`はこれを受けたときと、`VERSION`が上がって新しいService Workerに替わったとき（`controllerchange`。初めての登録と、更新ボタン・起動時更新の途中（`SM27_REFRESHING`）は除く）に、引っ越し案内と同じ形のダイアログ（`.migrate--update`）で「更新があります！」と大きな「更新する」を出す（閉じるボタン・自動で消えるタイマーはない。開いている間に1回だけ。スタンドアロンでも出す）。
  - **押したとき**：「更新中…」表示になり、`refresh.js`の`SM27_SYNC_CACHE`で未取得の先読みページ（`map/`・`goods/`）や版変更画像、新しいService Workerの切り替えまで（`no-cache`の304中心で）すべて揃えてから読み込み直すことで、1回で完了するようにしている（`localStorage`のリセットは行わず、オフライン等で失敗した場合はそのまま読み込み直す）。
  - **ほかの案内との関係**：インストール案内が出ていれば隠し、出ている間はインストール案内を出さない。github.io・パッケージ版では出さない。
- **インストール案内**：スタンドアロン／フルスクリーン表示でなく未閉じ（`sm27-install-dismissed`）の場合、Chrome/Edge/Androidでは`beforeinstallprompt`、iOSでは共有メニュー手順の案内を表示する（10秒タイマーで自動フェードアウト）。
- **iOSホーム画面アプリの入れ直し案内**：`navigator.standalone === true`かつ縦向きで、`load`後に実要素で測った`--safe-t`が`0px`の端末（旧`status-bar-style="default"`のまま入れている端末）にのみ、`.migrate--reinstall`形式の入れ直し推奨ダイアログ（左に説明・QR・リンクコピー、右に`assets/2027/img/irenaoshi.webp`）を表示する。×で閉じると`sm27-reinstall-dismissed`に`"1"`を保存し、更新ボタン（`refresh.js`）で版（`updatedAt`）が変わったときのみリセットして再表示する。ほしいものリストに品がある場合は共有リンクのQRコードも併せて表示する。
- **github.ioの扱い**：`SM27_SITE === "pages"`では`pwa.js`がService Workerを解除し`sm27-`キャッシュを削除する（前の版のService Workerがページを制御しているときは、解除せず`update()`で解除用の`sw-pages.js`に替え、削除・解除・読み込み直しを任せる。先に解除すると、閉じるまで前の版が制御したまま残り、キャッシュを作り直すため）。また`assets/js/config.js`の`migrate.enabled`が`true`なら、開くたびに新ドメインのURLコピー付き引っ越し案内を表示する（Android WebAPKでは外部リンクがアプリ内Custom Tabで開くためコピー方式を採用）。デプロイ時に差し替える`tools/sw-pages.js`は、旧版PWA導入済み端末の`sm27-`キャッシュ削除・登録解除・ページ再読み込みのみを行う。

---

## 7. パフォーマンス設計（速さのための決まり）

- **レイアウト計測のキャッシュ**：時間割の帯・見出し高さ・各日位置（`calendar/app.js`の`measure`）は保持し、画面サイズ変更・拡大縮小・フォント読み込み時のみ再計測する。スクロールごとにDOM計測や同一値の書き戻しを行わない。
- **イベント間引き**：`resize`・`scroll`・持ち手ドラッグは`requestAnimationFrame`で1フレーム1回にまとめる。`fitEvents`は画面幅が変わったとき・ピンチ終了時・持ち手確定時のみ実行する。2カラム幅計測は641px以上のみ。
- **遅延生成と可視範囲制御**：雪ミク電車欄は600px手前で生成し、15秒更新は可視時のみ。マップ拡大時のブース名・中身は非表示段階で`content-visibility: hidden`とし、MapLibreやライブラリ類も必要になるまで読み込まない。
- **軽量なフォントと差分更新**：Webフォントは見出し用のDela Gothic Oneのみ非同期読み込みし、本文は端末フォントを使う。ほしいものリストの♡更新は押した品のみ反映する。手元バリデーション（`[map]`警告）は`localhost`・`127.0.0.1`のみで実行する。

---

## 8. 姉妹プロジェクト（`hokkaido_delay/`）

- [北海道運行情報](https://github.com/realryo1/hokkaido_delay)（<https://realryo1.github.io/hokkaido_delay/>）は、2026-10-27に別リポジトリへ分離した姉妹プロジェクト。手元では`.gitignore`済みの`hokkaido_delay/`に配置する。
- 本リポジトリから運行情報のファイルは参照・読み込みしない（許可されているのはリンク、サイドバーからの公開URLのiframe表示、手元実行時の`localUrl`によるiframe表示、`.vscode/launch.json`の一括デプロイのみ）。
- デザインはサイトごとに独立管理する（`base.css`を変更しても運行情報側へは反映しない）。

---

## 9. 開発ツール・テスト・画像・デプロイ

### 9.1 ローカル確認と自動テスト

- **静的配信**：`website/`をVSCodeのLive Server等で配信する（手元では`SM27_SITE === "dev"`となり、開発用マニフェスト`manifest-dev.webmanifest`とモノクロアイコンに切り替わる）。
- **新旧サイト自動テスト**：`node tools/test-sites.mjs`（依存なし、Node22以降とChromeが必要）。`tools/split-sites.sh`で作り分け、新ドメインを`http://127.0.0.1:8801/`、旧サイトを`http://127.0.0.1:8802/sm27calendar/`で配信してヘッドレスChromeで検証する。
  - 新ドメイン：OGP・マニフェスト・Service Workerとキャッシュ・オフライン表示・更新ボタン
  - 旧サイト：引っ越し案内・OGP/マニフェスト削除・旧版PWA（既定`d05b59e`、`--old-ref`で変更可）からの解除と移行・同オリジン運行情報PWAの維持
  - パッケージ版：`tools/build-package.mjs`で作り（ネットが要る）、`file://`で開いて、サイドバー・カレンダー・グッズ⇄マップの取り次ぎ・下のバーの重なり・同梱のフォントとライブラリを確かめる（子フレームは別のオリジンになるので、DevToolsの別の世界で中を見る）
  - `--serve`で配信のみ実行可能（`http://127.0.0.1:8802/__switch?to=old|new`で旧サイト版を切り替え）。

### 9.2 専用エディタ（`tools/`・手元専用）

- **`tools/map-editor.html`**：会場マップのブース・売り場座標エディタ（Chrome/Edgeで直接またはLive Serverで開く）。
  - **配置**：ドラッグ移動・サイズ変更・複数選択・グリッド／要素吸着（Altで一時解除）・整列・等間隔・左右／上下反転（Shift+H / Shift+V。選んだものの外枠を軸に位置関係を保って鏡写しにし、壁の点と`labelY`も反転、名前の矢印を入れ替える）・グループ化（Ctrl+G / Ctrl+Shift+G、`floors.groups`に保存）・拡大時プレビューと警告チェック。
  - **編集できるもの**：売り場・ブースの追加・削除・複製（Ctrl+D・Delete）・重なり順の変更（最前面・最背面。Ctrl+Shift+] / [。壁・画像は最背面で売り場の下、最前面で売り場の上へ）、画像（`images`。パスを入れて足す・四隅の持ち手は縦横比を保つ・元の縦横比に戻す）、売り場の種類（`kind: "text"`は「文字だけ」で、枠も地も描かず、ブースの近さの警告にも数えない）・説明（`spot`）・名前・文字の大きさ・文字の色（`color`）・`labelY`、ブースの番号・そのブースだけの大きさ（チェックすると四隅と辺の持ち手で変えられる）・角度（反転すると逆向きになる）、壁（`lines`。足す・点の移動・ダブルクリックで点を足す・Alt+クリックで点を消す・太さ・閉じる・3点を通る円弧）、フロアの`id`・`label`・`sub`・`pending`・`bg`・`view`・`tile`、閉じた壁の`fill`も編集できる。フロアの追加・削除と`spots`・`booths`（一覧）の中身はデータファイルを直接編集する。
  - **書き戻し**：Ctrl+Sで、開いているフロアの変えたところだけを書き戻す（変えた売り場はその1行を書き直し、ほかの行とコメントは残す。消した売り場の上のコメントは次の売り場へ付け替える。保存先ファイルはIndexedDBに記憶）。書き戻したあと読み直してエディタと同じか確かめ、違えば保存しない。
  - **参照画像**：公式の会場マップなどを複数枚、マップの下に置ける。「位置を編集」（R）のあいだは画像だけを動かせ（ドラッグ・四隅で縦横比を保って拡大縮小・矢印）、画像ごとに表示・透過度・重なり順を変えられる。参照画像はデータに書かず、ブラウザのIndexedDBにデータとフロアの`id`ごとに保存する（開いたURLのオリジンごとに別。`file://`とLive Serverでは共有されない）。
- **`tools/gacha-editor.html`**：グッズガチャのカードの画像の切り抜きエディタ（直接開く）。`data.js`を読み、左の品を選ぶとその画像を公式サイトから表示する。画像の上で四角をドラッグすると、`img`の1行（`url`または`src`と`uv`）と、集合画像なら`goods.imageSources`の1行（元の寸法付き）を作ってコピーできる。縦横比（自由・1:1・3:4・1:√2）で四角を絞れる。書き戻しはせず、出た行を`data.js`に貼る。別オリジンの画像はcanvasに描かず、表示だけで切り抜きを計算する。
- **`tools/mesh-editor.html`**：簡易メッシュエディタ（直接開く）。作った形はブラウザに自動で残り、JSONのコピー・貼り付けとOBJの保存ができる。ガチャのパックの形（`pack3d.js`の`MESH`）は同じJSONの書き方で、手で貼り替える。
  - **線を引く**（D）：クリックで折れ線を置く。置く面は原点を通る面で、「正面」「横」「上」のボタンでだけ変わる（回しても変わらない）。引き終えると選択に切り替わる。
  - **移動**：選んだ点・線・面を、3軸の持ち手で軸に沿って動かす。直接ドラッグ（またはG）なら、線を引く面に沿って動かす。X・Y・Zで軸を固定。
  - **押し出し**（E）：選んだ線から板ポリを作る（点からは線、面からは厚み）。出てくる3軸の持ち手（矢印）をドラッグして伸ばす。動かすまでは確定せず、Escで取り消せる。
  - **オブジェクト**（4）：線・面でつながった形を丸ごと選ぶ。
  - **複製**（Ctrl+D）：選んだものを同じ場所に複製し、複製のほうを選ぶ。持ち手で動かすまでは確定せず、Escで取り消せる。
  - **格子にそろえる**：選んだ点（無ければ全部）を、一番近い格子の点へ動かす。
  - **回転**（R）：選んだものを、3軸の輪の持ち手で中心（両端の真ん中）の周りに回す（吸着ありで5度ずつ）。もう一度Rで移動の矢印に戻る。
  - **面を張る**（F）：選んだ3つ以上の点（または輪になった線）から1枚の面を作る。表裏はとなりの面にそろえ、無ければ見ている側を表にする。
  - **ブリッジ**（B）：選んだ離れた2本の線（折れ線どうし・輪どうし）の間に面を張る。点の数が違ってもよい。
- **`tools/plateau-chika.py`**：PLATEAU札幌市（2020年度）の地下街モデルのGMLから、地下街の床を1つにした形をJSONで出す（`python -P tools/plateau-chika.py <gml> > plateau.json`、出力を`website/map/chika.js`の`plateau`に貼る）。shapelyが要る（`pip install --user shapely`。`-I`ではユーザーのパッケージが読まれないので`-P`）。CityGMLのZIPは2.7GBあるが、使うのは中のGML（24MB）1つだけ。元データはリポジトリに入れない。
- **`tools/chika-editor.html`**：周辺の地図の地下街（`website/map/chika.js`）をMapLibre上で編集・書き戻すエディタ。OSMの通路の線・モールの面と、PLATEAUの面の外周・穴の頂点を動かす・足す・消す、新しい通路・面を描く、通路を延ばす、線を閉じる（終点に始点を足した輪の通路。始点を動かす・消すと終点もついてくる）、線を閉じて面にする（通路を`areas`に移す）、選んだものを削除（Deleteキーは押した頂点、なければ選んだもの）、PLATEAU・OSMの表示の切り替え。面は中では輪を閉じずに持ち、保存で閉じる（何も直さずに保存すると元と同じ中身になる）。`plateau-chika.py`でPLATEAUの面を作り直すと、エディタで直した`plateau`は上書きされる。保存後は`sw.js`の`VERSION`を上げる。
- **`tools/rail-editor.html`**：周辺の地図の路線図（`website/map/rail.js`）をMapLibre上で編集・書き戻すエディタ。保存後は`sw.js`の`VERSION`を上げる。
- **`tools/map-tiles-editor.html`**：オフライン保存する拡大率14のタイル（`website/map/tiles.js`）を地図上で選択・書き戻すエディタ。範囲変更時は`offline.js`の`TEXT.range`と`sw.js`の`VERSION`も更新する。
- **`tools/icon-app.html`・`iconnew.html`・`ogp.html`・`ogp-gacha.html`**：アイコン・favicon（`?favicon`）・OGP画像（アプリ・グッズガチャ）の元HTML。OGP・紹介動画・SNS用の画像の見た目は`document/promoDesign.md`にそろえる。

### 9.3 画像形式（WebP・PNG-8減色）

ページの中で見せる画像（運行ダイヤ・早朝待機の案内図・入れ直しの比較など）はWebP（品質85）にする。PNG・JPEGの約半分になり、文字の多いダイヤも拡大して見比べて劣化はほぼ分からない。アイコン・OGPは互換性のためPNGのままにする。

```python
from PIL import Image

Image.open("souchou.png").convert("RGB").save("souchou.webp", "WEBP", quality=85, method=6)  # 透過があれば RGBA
```

`website/assets/img/`と`website/assets/2027/img/`のPNG（`favicon-32.png`を除く）はPNG-8（256色・中央値カット・ディザなし）に減色して配置する（オクトリーやディザありではグラデーションに段差やノイズが出るため）。

```python
from PIL import Image

im = Image.open("ogp.png").convert("RGB")
im.quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save("ogp.png", optimize=True)
```

### 9.4 デプロイと公開先の作り分け

- **実行方法**：VSCodeでF5（「Deploy:カレンダー（sm27calendar）」または姉妹プロジェクト同時の「Deploy:一括（カレンダー＋運行情報）」）を実行すると、`tools/deploy-pages.mjs`が未コミット変更を確認したうえで`main`をpushし、GitHub Actionsの`.github/workflows/deploy-pages.yml`を起動して両公開先のCDN反映（`assets/js/config.js`の`updatedAt`・`Last-Modified`変化）まで待機する。`--dry-run`で確認のみ実行可能。アップロード直後の成果物がGitHub側でまだ見えず「Deploy to GitHub Pages」だけが失敗したとき（`No artifacts named "github-pages"`）は、失敗したジョブを最大2回まで自動で再実行する。
- **ワークフロー処理**：`updatedAt`書き換え→`tools/split-sites.sh`で新ドメイン用（`website/`）とgithub.io用（`_pages/`）に分離→esbuildでJS/CSS圧縮→GitHub PagesとVercel CLI（Secrets：`VERCEL_TOKEN`・`VERCEL_ORG_ID`・`VERCEL_PROJECT_ID`、Vercel側はRoot Directoryを`website`・Git連携オフ）へ公開。
- **新ドメインURLの管理**：サイトのJSでは`assets/js/util.js`の`TT_UTIL.appUrl`だけに書く（引っ越し案内の行き先・パッケージ版の共有リンク）。ほかに`website/index.html`（canonical・OGP。静的に置く必要がある）・`website/goods/gacha/index.html`（OGPの画像）と、`deploy-pages.yml`の`APP_URL`（F5の反映待ちと自動テストが読む）にある。github.ioのURLは画面やドキュメントに出さない。

|項目|新しいドメイン（Vercel）|github.io（GitHub Pages）|手元（Live Server等）|パッケージ版（file://）|
|---|---|---|---|---|
|`SM27_SITE`|`"app"`|`"pages"`|`"dev"`|`"file"`（`precache.js`が`location.protocol`で決める）|
|サイドバー・日付バー|出す|出さない（カレンダーだけ）|出す|出す（運行情報は出さない）|
|オフライン保存|カレンダー＋グッズ＋マップ|しない（`sw.js`は解除用`sw-pages.js`）|カレンダー＋グッズ＋マップ|ファイルがそのまま手元にある（Service Worker・地図の保存は無し）|
|インストール（マニフェスト）|できる（`id: "/"`）|できない（`PWA:start`〜`end`とマニフェスト削除）|できる（`manifest-dev.webmanifest`）|できない（`PWA:start`〜`end`とマニフェスト削除）|
|OGP・canonical|新ドメインのURL|OGP削除（`OGP:start`〜`end`）。canonicalは新ドメイン|新ドメインのURL|新ドメインのURL（そのまま）|
|更新ボタン|キャッシュ入れ替え|最新取得して再読み込み（`sm27-`のみ削除）|キャッシュ入れ替え|出さない（起動時の最新確認もしない）|
|アイコン|`icon-app-512.png`|ホーム画面（`apple-touch-icon`）は`icon-calendar-512.png`に替える（案内には両方を出す）|開発用（モノクロ）|元のまま|
|引っ越し案内|出さない|`migrate.enabled`が`true`なら毎回出す|出さない|出さない|

- **github.ioの廃止方針**：同一github.io配下の別PWAとAndroidで競合する不具合があるため廃止予定。移行期間中はPWAとOGPを外したカレンダー＋引っ越し案内として残し、廃止後は新ドメインへ転送する`index.html`と解除用`sw.js`の2ファイル構成にする。

### 9.5 パッケージ版（保存用。`tools/build-package.mjs`）

zipを展開して`index.html`をダブルクリック（`file://`）するだけで、運行情報以外（カレンダー・マップ・グッズ・ほしいものリスト）を手元で使える版。`node tools/build-package.mjs`で`dist/`（gitに入れない）に`sm27app-YYYYMMDD/`と`.zip`を作る（`--out`で出力先、`--no-zip`でフォルダだけ）。

- **道具がすること**：`website/`を写す（`sw.js`・マニフェスト・`test_`は入れず、`index.html`の`PWA:start`〜`end`を消す）。`assets/js/config.js`の`updatedAt`を作った時刻にする。cdnjsのライブラリ（ソースのURLの直後のSRIで中身を確かめる）を`assets/vendor/`に、Google FontsのDela Gothic One（woff2を全部）を`assets/vendor/fonts/`に入れ、各ページのフォントの読み込みを同梱のCSSに替える。ライセンスを`assets/vendor/LICENSES.txt`に、`README.md`と`LICENSE`を一番上に入れる。新しいcdnjsのライブラリを使うときは、道具の`LICENSES`の表にも足す（無いと中断）。
- **`website/`側の違い**（`util.js`の`TT_UTIL.file`。`file://`のときだけ）：
  - フォルダのURLは開けないので`index.html`まで書く（`TT_UTIL.pageUrl`。インラインの`index.html`のiframeと`calendar/index.html`の枠への移動は直接書く）。
  - オリジンが`"null"`になるので、`postMessage`の宛先は`"*"`（`TT_UTIL.msgOrigin`）、受けるときは`ev.source`だけで相手を確かめる（`TT_UTIL.sameOrigin`）。
  - 子のページから親を読めないので、安全な余白と下のバーの重なりは、`nav.js`が`postMessage`（`sm27: "embed"`の`safe`・`navH`）で送り、`embed.js`が受け取る。
  - ライブラリは`TT_UTIL.loadLib`が同梱の`assets/vendor/`を先に読む（SRIは付けない。無ければcdnjs）。
  - 運行情報（外部URLの項目）・更新ボタン・起動時の最新確認・インストール案内・地図の保存は出さない。ほしいものリストの共有リンクは公開のURL（`TT_UTIL.appUrl`）で作る。
- **ネットが要るもの**：周辺の地図の背景（OpenFreeMapのタイル。`file://`から読めないので入れられない）と、公式ページなどへのリンク。会場マップ（SVG）はオフラインでも出る。
- **ブラウザの保存**：`file://`ではブラウザごとに1つの保存場所になる（Chromeではほかの`file://`のページと共有）。ほしいものリストなどは公開サイトとは別に保存される。

---

## 10. 制作・運用上の注意とストレージキー一覧

### 10.1 制作・データ作成時の注意

- **著作権・引用**：`official/`はコミット禁止。公式の文章は書き写さず、事実とカラーパレットのみ使用する。公式画像は原則リポジトリに保管せず、端末で公式サイトから取得して表示する（その都度の取得とキャッシュは可）。例外として、事実と情報が主体の画像は保管する（`assets/2027/img/`の早朝待機の案内図`souchou.webp`、雪ミク電車の運行ダイヤ`yukimiku_h.webp`・`yukimiku_y.webp`、ウイングベイ2Fの床`wingbay2F.svg`）。出典を示す。
- **ライセンス**：リポジトリはMIT（`LICENSE`）。他者の画像はMITの対象外で、`LICENSE`の末尾に一覧する。他者の画像を足したり消したりしたら、その一覧も直す。
- **色の明るさ**：明るいグラデーションのボタンと淡い文字は公式サイトの踏襲。コントラスト比が低くても、濃くしない。
- **グッズデータ整理**：1つのグッズは1行・1ブースにのみ入れ、公式グッズ一覧を正として企業のお品書きは`src`に追加する。品名・価格が不明な紹介品のみ`more`へ書く。26年と27年のデータは混ぜない。`floors.areas`の並びを変えたら`groups`の`"a"`番号も直す。チ・カ・ホ広場マップの面積・使用料は入れない。
- **表記補正例**：2026年データで公式一覧に「ぬいくるみバッジ」とあったものは、ブース紹介・商品名に合わせて「ぬいぐるみバッジ」に統一している。

### 10.2 ブラウザ保存キー一覧

|ストレージ|キー|用途|更新ボタン時|
|---|---|---|---|
|localStorage|`sm27-venue-pref`|カレンダーの会場列の並び順・表示設定|保持|
|localStorage|`sm27-board-w`|カレンダー2カラムの左列幅（%）|削除|
|localStorage|`sm27-goods-wish-w`|グッズ2カラムの左列幅（%）|削除|
|localStorage|`sm27-install-dismissed`|インストール案内を閉じた状態|削除|
|localStorage|`sm27-wish-{year}`|年ごとのほしいものリスト（`{ id: 個数 }`）|保持|
|localStorage|`sm27-wish-group`|ほしいものリストのまとめ方（`where`/`tag`）|保持|
|localStorage|`sm27-wish-sort`|ほしいものリストの並び順（`price`/`where`）|保持|
|localStorage|`sm27-wish-tags`|ほしいものリストのタグ表示（`on`/`off`）|保持|
|sessionStorage|`sm27-refreshed`|更新ボタン成功後の通知表示フラグ|一時使用|
|sessionStorage|`sm27-update-checked`|起動時の`config.js`（`updatedAt`）更新確認済みフラグ|一時使用|
|sessionStorage|`sm27-mixed`|版の混在で読み込み直したフラグ（繰り返さないため。正しく動いたら消す）|一時使用|
|Cache Storage|`sm27-map`内`/.sm27/settings`|地図の自動保存設定と最終ダウンロード日時|保持|
