// アプリの設定のうち年に関係ないもの（最終更新日時・画面の決まった文言・サイドバー・引っ越しの案内）。window.TT_DATA。
// 年ごとのデータは assets/2027/data.js（window.TT_YEAR）にある。
// 枠（index.html）とカレンダー（calendar/）が読む。

window.TT_DATA = {
  // 掲載情報の最終更新日時（日本時間）。ここ1か所だけに持つ。デプロイ時にワークフローが、パッケージ版は build-package.mjs が書き換える。
  // 枠の refresh.js が起動時にこのファイルを取り直して比べ、変わっていれば読み込み直す
  updatedAt: "2026-10-23 39:39",

  // 画面に出る固定の文言。サイト名（name）・免責（disclaimer）・凡例（legend）は年ごとなので assets/2027/data.js にある。
  // <head> のメタタグ（title / description / OGP）は index.html に静的に置く必要があるので、サイト名や説明を変えるときは index.html のそちらも合わせて直す
  site: {
    subtitle: "非公式<wbr>アプリ",
    boardHint: "二本指で拡大縮小、予定タップで詳細表示",
    venuesTitle: "公式イベント",
    // 公式と非公式の会場カードの間に置く、連動企画（calendar.collabs）の表題
    collabTitle: "連動企画",
    // 非公式の会場カードの前に置く表題
    fanTitle: "非公式イベント",
    // フッター（免責の下）に出すリポジトリへのリンク
    repo: { label: "GitHub リポジトリ", url: "https://github.com/realryo1/sm27calendar" },
    // 予定のバッジ名
    badges: { fan: "非公式", tentative: "時間仮", cinema: "映画館でも", firstDay: "初日", lastDay: "最終日" },
    // 予定カード・会場カードの見出しやラベル
    labels: {
      place: "場所",
      station: "最寄り",
      price: "値段",
      open: "開場",
      startWithOpen: "開演",
      startOnly: "時間",
      lastEntry: "最終入場",
      endTime: "終演",
      unannounced: "未発表",
      allDayUnannounced: "時間<wbr>未発表",
      toGoods: "グッズへ",
      toMenu: "メニューへ", // コラボメニュー（goods が food-○○）
      toMap: "マップへ",
    },
    // 雪ミク電車いまどこ（市電マップ）の共通文言。年ごとの文言・運行ダイヤ画像・運行期間・時刻表は assets/2027/data.js の train
    train: {
      // 日付ボタンの並びの「市電いまどこ」ボタン（会場一覧の市電の欄へ移る）。false で出さない（市電の欄は残る）
      showChip: true,
      chip: "市電いまどこ",
      chipEn: "TRAM",
      title: "雪ミク<wbr>電車<wbr>いまどこ？",
      titleSub: "（在線予測）",
      offPeriod: "運行期間外",
      now: "いま",
      dateLabel: "日付",
      timeLabel: "時刻",
      mapLabel: "札幌市電ループ線の路線図と雪ミク電車の予測位置",
    },
    updatedPrefix: "最終情報更新：",
  },

  // github.io の引っ越しの案内（pwa.js）。enabled: true にすると、github.io で開くたびに出す（×で閉じられる。新しいドメインと手元（LiveServer など）では出さない）。
  migrate: {
    enabled: true,
    title: "【 大規模アップデートのお知らせ 】",
    text: "マップ・グッズ・運行情報を追加！<br>新サイトで再登録をお願いします。<br>※旧サイトは12月末で終了します",
    button: "URLをコピー",
  },

  // サイドバー（スマホは画面の下のバー）で、カレンダーからグッズ・マップ・運行情報に切り替える（nav.js）。
  // 新しいドメインと手元だけで出し、github.io では切り替えボタンを出さない（日付のガラスのバーは出す。precache.js の SM27_SITE）。先頭の項目がカレンダー。
  // url のページは iframe で重ねて表示する（?embed=1 で、向こうのページのカレンダーへ戻るリンクなどを隠す）。
  // url の無い項目（カレンダー以外）は、中身の無い表示（背景だけ）。
  // マップ（map/）とグッズ（goods/）は別のページで、別の iframe。データはどちらも assets/2027/data.js。行き来は nav.js が取り次ぐ。
  // localUrl は、手元（localhost・127.0.0.1・tailscaleの*.ts.net）で開いたときに url の代わりに開くページ（運行情報は、公開前の変更を手元の hokkaido_delay/ で確かめるため）。
  // preload: true は、開く前に裏で読み込んでおく（運行情報は1分ごとに取得し続けるので、押そうとしたときだけ読み込む）。
  // pass は、カレンダーの URL からそのページへ渡す引数（ほしいものリストのリンク ?view=goods&wish=… の wish と、雪ミク電車の日時 at）
  // underBar: true は、641〜1023pxの2カラムで iframe を下のバーの裏まで広げる（右の列をバーの裏に流す。左の列をバーの上で止めるのは向こうのページ。app.css の .app-view--under）
  nav: {
    label: "表示の切り替え",
    items: [
      { id: "calendar", label: "カレンダー", icon: "calendar" },
      { id: "map", label: "マップ", icon: "map", url: "map/?embed=1", preload: true, pass: ["at"] },
      { id: "goods", label: "グッズ", icon: "bag", url: "goods/?embed=1", preload: true, pass: ["wish"], underBar: true },
      { id: "delay", label: "運行情報", icon: "train", url: "https://realryo1.github.io/hokkaido_delay/?embed=1", localUrl: "/hokkaido_delay/website/?embed=1", underBar: true },
    ],
  },
};
