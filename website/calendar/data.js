// カレンダーのデータ（イベント・会場・日付・画面の文言）。雪ミク電車の時刻表などは ../assets/js/train.js
// 枠（../index.html。サイドバー・引っ越しの案内・起動時の更新の確認）も読む。画像などのパスはサイトの一番上から書く
// 時刻は "HH:MM"（24時間表記）。tentative: true は公式未発表で仮置きした時間、"end" は終演のみ仮。
// sessions: 公演ごとの違いだけを子要素に書く（読み込み時に共通項目と合成して、公演ごとの予定に展開する）
// price: 値段。文字列、または複数行にしたいときは文字列の配列（会場カードの「最寄り」の下に出る）
// wait.start: 早朝待機の開始目安＝日の出時刻（wait.start〜start をグラデーションで描くための内部値。時刻は画面に表示しない）、lastEntry: 最終入場、marks: 時刻の目印線。

window.TT_DATA = {
  // 掲載情報の最終更新日時（日本時間）。deploy時に自動で更新される
  updatedAt: "2026-10-23 39:39",

  // 画面に出る固定の文言。<head> のメタタグ（title / description / OGP）は index.html に静的に置く必要があるので、
  // サイト名や説明を変えるときは index.html のそちらも合わせて直す
  site: {
    name: "SNOW MIKU 2027",
    subtitle: "非公式アプリ",
    boardHint: "二本指で拡大縮小、予定タップで詳細表示",
    // 1日目の先頭で予定のない会場の列（A〜C）に置くチュートリアル
    scrollHint: "スクロールしてみよう！\n下に予定が続きます",
    venuesTitle: "公式イベント",
    // 非公式の会場カードの前に置く表題
    fanTitle: "非公式イベント",
    disclaimer: "本サイトは非公式です。<br>このページの問い合わせはx.com/realryo1にお願いします。<br>情報の正確性には留意していますが、最終的な判断は利用者が行ってください。<br><br>「非公式」表示のイベント（初音銀華祭2027）はファンが主催するもので、SNOWMIKU公式イベントではありません。",
    // フッター（免責の下）に出すリポジトリへのリンク
    repo: { label: "GitHub リポジトリ", url: "https://github.com/realryo1/sm27calendar" },
    toBoard: "▲ カレンダーへ",
    // 予定のバッジ名
    badges: { official: "公式", fan: "非公式", tentative: "時間仮" },
    // 凡例。mark は app.js の描き分けキー（badge 系は badges の名前、open / wait は帯の色見本）。今の画面に出ているものだけ載せる
    legend: [
      { mark: "fan", text: "非公式（ファン主催・公式とは無関係）" },
      { mark: "open", text: "開場〜開演" },
      { mark: "wait", text: "早朝待機（前年参考）" },
    ],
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
    },
    // 雪ミク電車いまどこ（市電マップ）の文言。運行期間・時刻表などのデータは train.js
    train: {
      // 日付ボタンの並びの「市電いまどこ」ボタン（会場一覧の市電の欄へ移る）。false で出さない（市電の欄は残る）
      showChip: true,
      chip: "市電いまどこ",
      chipEn: "TRAM",
      title: "雪ミク<wbr>電車<wbr>いまどこ？",
      titleSub: "（在線予測）",
      tripsSummary: "発車時刻（2027年ダイヤ）",
      // 発車時刻の折りたたみに出す公式の運行ダイヤ。選んだ日付が平日か土日祝かで切り替える。タップで出典（source）を開く
      timetable: {
        images: {
          // size は画像の幅・高さ（読み込み前に枠を確保してレイアウトのずれを防ぐ）
          weekday: { src: "assets/img/yukimiku_h_2027.png", size: [800, 602], alt: "雪ミク電車 運行ダイヤ 平日（内回り）" },
          holiday: { src: "assets/img/yukimiku_y_2027.png", size: [800, 644], alt: "雪ミク電車 運行ダイヤ 土曜・日曜・祝日（外回り）" },
        },
        source: "https://www.stsp.or.jp/business/streetcar/time/#yukimiku",
        note: "公式の運行ダイヤ。タップすると出典（札幌市交通事業振興公社）が開きます。",
      },
      note: "雪ミク電車2027の公式運行ダイヤから計算しています。<br>天候・交通事情や定期点検などにより、時刻・運行車両・行先が変わることがあります。",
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
    appUrl: "https://sm27app.realryo1.jp/",
    title: "【 大規模アップデートのお知らせ 】",
    text: "マップ・グッズ・運行情報を追加！<br>新サイトで再登録をお願いします。<br>※旧サイトは12月末で終了します",
    button: "URLをコピー",
  },

  // サイドバー（スマホは画面の下のバー）で、カレンダーからグッズ・マップ・運行情報に切り替える（nav.js）。
  // 新しいドメインと手元だけで出し、github.io では切り替えボタンを出さない（日付のガラスのバーは出す。precache.js の SM27_SITE）。先頭の項目がカレンダー。
  // url のページは iframe で重ねて表示する（?embed=1 で、向こうのページのカレンダーへ戻るリンクなどを隠す）。
  // url の無い項目（カレンダー以外）は、中身の無い表示（背景だけ）。
  // マップ（map/）とグッズ（goods/）は別のページで、別の iframe。データはどちらも goods/ のもの。行き来は nav.js が取り次ぐ。
  // localUrl は、手元（localhost・127.0.0.1）で開いたときに url の代わりに開くページ（運行情報は、公開前の変更を手元の hokkaido_delay/ で確かめるため）。
  // preload: true は、開く前に裏で読み込んでおく（運行情報は1分ごとに取得し続けるので、押そうとしたときだけ読み込む）。
  // pass は、カレンダーの URL からそのページへ渡す引数（ほしいものリストのリンク ?view=goods&wish=… の wish と、雪ミク電車の日時 at）
  nav: {
    label: "表示の切り替え",
    items: [
      { id: "calendar", label: "カレンダー", icon: "calendar" },
      { id: "map", label: "マップ", icon: "map", url: "map/?embed=1", preload: true, pass: ["at"] },
      { id: "goods", label: "グッズ", icon: "bag", url: "goods/?embed=1", preload: true, pass: ["wish"] },
      { id: "delay", label: "運行情報", icon: "train", url: "https://realryo1.github.io/hokkaido_delay/?embed=1", localUrl: "/hokkaido_delay/website/?embed=1" },
    ],
  },

  // 表示する時間帯（時）
  range: { start: 6, end: 23 },

  // 表示する日（"YYYY-MM-DD"）。日付・曜日の表記は app.js が作る
  days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07"],

  // 会場情報（letter / name / short / area / address / station / theme / fan）も各予定に直接書く。
  // letter は会場の識別・並び順・記号で、同じ会場の予定は letter を揃える。short は会場見出しに出す名前（省略時は name）、area は見出しの補足
  events: [
    {
      id: "wingbay",
      title: "SNOW <wbr>MIKU <wbr>2027\nメイン<wbr>イベント",
      letter: "A",
      name: "ウイングベイ小樽",
      area: "小樽築港駅",
      address: "5番街2F・3番街2F 他",
      station: "JR函館本線「小樽築港駅」",
      price: "無料",
      theme: "pink",
      days: ["2027-02-06", "2027-02-07"],
      // 早朝待機の折りたたみの上に出す案内
      lead: "札幌～小樽築港は片道で50分～30分、800円かかります。",
      // 早朝待機。start は日の出時刻の目安、image は2027の公式の待機列形成場所の案内図で出典は source
      wait: {
        start: "06:00",
        label: "早朝待機",
        summary: "早朝待機について",
        image: "assets/img/souchou.png",
        imageSize: [1500, 1000], // 画像の幅・高さ（読み込み前に枠を確保してレイアウトのずれを防ぐ）
        source: "https://snowmiku.com/2027/event-wingbay.html#event-wingbay-info",
        imageAlt: "待機列形成場所の案内図",
        imageNote: "あまり早く到着すると迷惑なものの、人気商品が欲しいならJRの始発よりも早く到着することを推奨します。現地の警備員の指示に従うほか、冗談抜きで死ぬほど寒いので防寒対策はしっかりすること。徒歩数分の距離にセブンイレブンと銭湯あります。<br>画像をタップすると出典（SNOW MIKU 2027 公式サイト）が開きます。",
      },
      // 時刻の目印線（first train: 札幌からの函館本線始発の小樽築港着）
      marks: [
        {
          time: "06:52",
          label: "小樽築港駅 始発着",
          detail: "JR函館本線 札幌 6:09発 → 小樽築港 6:52着",
        },
      ],
      start: "10:00",
      end: "17:00",
      lastEntry: "16:30",
      range: true,
      official: true,
      links: [{ label: "公式ページ", url: "https://snowmiku.com/2027/event-wingbay.html" }],
    },
    {
      title: "SNOW <wbr>MIKU <wbr>LIVE! <wbr>2027",
      letter: "B",
      name: "Zepp Sapporo",
      area: "中島公園駅",
      address: "北海道札幌市中央区南9条西4丁目",
      station: "地下鉄南北線「中島公園駅」／市電「山鼻9条駅」",
      price: ["1Fスタンディング 9,000円", "2F着席指定席 9,500円", "U-18席（着席指定席） 3,900円", "※入場時別途ドリンク代600円必要"],
      theme: "violet",
      days: ["2027-02-05", "2027-02-06", "2027-02-07"],
      official: true,
      tentative: "end",
      note: "公演時間は約2時間の予定。<br>ドリンク代はZepp側の収益となるシステム。現金・交通系ICが使用可能。",
      links: [{ label: "公式ページ", url: "https://snowmiku.com/2027/event-live.html" },{ label: "ドリンク代の公式ポスト", url: "https://x.com/zeppsapporo/status/2055893701357146217" }],
      // sessions: 上の共通項目を引き継ぐ公演ごとの項目（id・sub・時間。上と同じ項目を書けばその公演だけ上書き）
      sessions: [
        { id: "live-day", sub: "昼公演", open: "12:00", start: "13:00", end: "15:00" },
        { id: "live-night", sub: "夜公演", open: "16:00", start: "17:00", end: "19:00" },
      ],
    },
    {
      id: "digital-stars",
      title: "Digital Stars",
      letter: "C",
      name: "SYNC north",
      short: "Digital Stars",
      area: "すすきの駅",
      address: "北海道札幌市中央区南2条西5丁目6-1 Sプラザ2.5ビル",
      station: "地下鉄南北線「すすきの駅」",
      price: ["4,400円（税込）", "※入場時別途ワンドリンク代600円（現金）必要"],
      theme: "orange",
      days: ["2027-02-06"],
      open: "18:30",
      start: "19:30",
      end: "21:30",
      // 予定ブロックの時刻を「開演 ▶ 終演」で出す（省略時は START 開演のみ）
      range: true,
      official: true,
      note: "DJイベント。出演はかいりきベア（ギター演奏）、サツキ、ハナカミリユウ。バーチャルシンガーの出演はありません。<br>WEB抽選先行受付：2026年11月19日（木）12:00～12月14日（月）23:59<br>当落発表・入金：12月17日（木）15:00～12月22日（火）23:59<br>※予定は変更になる可能性があります。会場への問い合わせは不可。",
      links: [
        { label: "公式ページ", url: "https://snowmiku.com/2027/event-digital-stars.html" },
        { label: "Digital Stars ポータルサイト", url: "https://digitalstars.club/" },
        { label: "かいりきベア X", url: "https://x.com/kairiki_bear" },
        { label: "サツキ X", url: "https://x.com/32ki_May" },
        { label: "ハナカミリユウ X", url: "https://x.com/Nakayakusyon" },
      ],
    },
    {
      id: "chikaho",
      title: "グッズ販売・<wbr>展示・<wbr>マルシェ",
      letter: "D",
      name: "チ・カ・ホ（札幌駅前通地下歩行空間）",
      short: "チ・カ・ホ",
      area: "さっぽろ駅",
      address: "札幌駅前通地下歩行空間（北3条交差点広場・憩いの空間 北1東）",
      station: "地下鉄「さっぽろ駅」／JR「札幌駅」",
      theme: "teal",
      days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07"],
      allDay: true,
      official: true,
      note: "グッズ販売・展示など：北3条交差点広場（西）<br>マルシェ：憩いの空間（北1東）<br>開催時間は未発表。予定は変更になる可能性があります。",
      links: [
        { label: "会場一覧（公式）", url: "https://snowmiku.com/2027/info-venue.html" },
        { label: "広場マップ（札幌駅前通まちづくり）", url: "https://www.sapporo-chikamichi.jp/guide/" },
      ],
    },
    {
      id: "ginkasai",
      title: "初音<wbr>銀華祭 <wbr>2027",
      // 予定カードが小さくてタイトルが収まらないときに出す短いタイトル
      minTitle: "銀華祭",
      letter: "F",
      name: "北海道大学 クラーク会館講堂",
      short: "初音銀華祭2027",
      area: "ファンメイドライブ（非公式）",
      fan: true,
      address: "北海道札幌市北区北8条西7丁目",
      station: "JR北海道「札幌駅」",
      price: "無料",
      theme: "gold",
      days: ["2027-02-06"],
      official: false,
      // 終演時刻は主催者も「目安」としているので、終演のみ仮
      tentative: "end",
      // 予定の中に終演時刻を別の行で出す（仮の終演は「（目安）」を付ける）
      showEnd: true,
      note: "<strong>ファン主催の非公式イベントです。</strong><br>終演時刻はあくまで目安です。<br>北海道大学ボーカロイド同好会様からの掲載許可を頂いています。<br>前売りチケットは完売しましたが、昼・夜公演双方、当日券が一定数用意される予定です。",
      links: [
        { label: "チケット（ライブポケット）", url: "https://livepocket.jp/t/a70rn" },
        { label: "開催告知ポスト", url: "https://x.com/HatsuneGinkasai/status/2112861563627679930" },
        { label: "時間発表ポスト", url: "https://x.com/HatsuneGinkasai/status/2119006961656033512" },
        { label: "北海道大学ボーカロイド同好会 X", url: "https://x.com/Hokkaidouniv_VC" },
      ],
      // 昼・夜の2公演（開場は各1時間前）。チケットの受付状況は主催者のお知らせどおり
      sessions: [
        { id: "ginkasai-day", sub: "昼公演", open: "12:30", start: "13:30", end: "15:00" },
        { id: "ginkasai-night", sub: "夜公演", open: "16:30", start: "17:30", end: "20:00", lead: "前半にキャラクターによる30分〜1時間程度のDJライブを予定しています。" },
      ],
    },
    {
      title: "雪ミク<wbr>電車",
      letter: "E",
      name: "雪ミク電車",
      area: "札幌市電",
      address: "札幌市電 全線",
      station: "市電各停留場",
      price: "1乗車 230円",
      theme: "indigo",
      official: true,
      period: "2026年11月21日（土）～2027年3月21日（日）",
      live: true,
      links: [
        { label: "公式ページ", url: "https://snowmiku.com/2027/event-train.html" },
        { label: "札幌市交通事業振興公社", url: "https://www.stsp.or.jp/event/yukimiku2027/" },
        { label: "運行ダイヤ（公式）", url: "https://www.stsp.or.jp/business/streetcar/time/#yukimiku" },
      ],
      sessions: [
        { id: "train-weekday", sub: "平日・内回り", days: ["2027-02-04", "2027-02-05"], start: "06:23", end: "21:20" },
        { id: "train-holiday", sub: "土日祝・外回り", days: ["2027-02-06", "2027-02-07"], start: "07:21", end: "21:21" },
      ],
    },
  ],
};
