// カレンダーの2027年のデータ（イベント・会場・日付と、年ごとの文言）。雪ミク電車の時刻表などは assets/2027/train.js
// 年に関係ない設定（最終更新日時・決まった文言・サイドバー・引っ越しの案内）は assets/js/config.js。このファイルはその後に読み込み、window.TT_DATA に足す。
// カレンダー（calendar/）と枠（index.html。日付のバー）が読む。画像などのパスはサイトの一番上から書く（年ごとの画像は assets/2027/img/）
// firstDay / lastDay: 会期の初日・最終日（"YYYY-MM-DD"）。その日の予定の枠に「初日」「最終日」を出す
// 時刻は "HH:MM"（24時間表記）。tentative: true は公式未発表で仮置きした時間、"end" は終演のみ仮。
// sessions: 公演ごとの違いだけを子要素に書く（読み込み時に共通項目と合成して、公演ごとの予定に展開する）
// price: 値段。文字列、または複数行にしたいときは文字列の配列（会場カードの「最寄り」の下に出る）
// wait.start: 早朝待機の開始目安＝日の出時刻（wait.start〜start をグラデーションで描くための内部値。時刻は画面に表示しない）、lastEntry: 最終入場、marks: 時刻の目印線。

// 画面の文言のうち年ごとのもの。サイト名を変えるときは index.html の title / meta も合わせて直す
Object.assign(window.TT_DATA.site, {
  name: "SNOW MIKU 2027",
  disclaimer: "本サイトは非公式です。<br>このページの問い合わせはx.com/realryo1にお願いします。<br>情報の正確性には留意していますが、最終的な判断は利用者が行ってください。<br><br>「非公式」表示のイベント（初音銀華祭2027）はファンが主催するもので、SNOWMIKU公式イベントではありません。",
  // 凡例。mark は app.js の描き分けキー（badge 系は badges の名前、open / wait は帯の色見本）。今の画面に出ているものだけ載せる
  legend: [
    { mark: "fan", text: "非公式（ファン主催・公式とは無関係）" },
    { mark: "open", text: "開場〜開演" },
    { mark: "wait", text: "早朝待機（前年参考）" },
  ],
});

// 雪ミク電車いまどこの、年ごとの文言と公式の運行ダイヤの画像（運行期間・時刻表は assets/2027/train.js）
Object.assign(window.TT_DATA.site.train, {
  tripsSummary: "発車時刻（2027年ダイヤ）",
  // 発車時刻の折りたたみに出す公式の運行ダイヤ。選んだ日付が平日か土日祝かで切り替える。タップで出典（source）を開く
  timetable: {
    images: {
      // size は画像の幅・高さ（読み込み前に枠を確保してレイアウトのずれを防ぐ）
      weekday: { src: "assets/2027/img/yukimiku_h.webp", size: [800, 602], alt: "雪ミク電車 運行ダイヤ 平日（内回り）" },
      holiday: { src: "assets/2027/img/yukimiku_y.webp", size: [800, 644], alt: "雪ミク電車 運行ダイヤ 土曜・日曜・祝日（外回り）" },
    },
    source: "https://www.stsp.or.jp/business/streetcar/time/#yukimiku",
    note: "公式の運行ダイヤ。タップすると出典（札幌市交通事業振興公社）が開きます。",
  },
  note: "雪ミク電車2027の公式運行ダイヤから計算しています。<br>天候・交通事情や定期点検などにより、時刻・運行車両・行先が変わることがあります。",
});

Object.assign(window.TT_DATA, {
  // 表示する時間帯（時）
  range: { start: 6, end: 23 },

  // 表示する日（"YYYY-MM-DD"）。日付・曜日の表記は app.js が作る
  days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07"],
  // URLの#日付やイベント当日でないとき（開催前など）に最初に表示する日
  defaultDay: "2027-02-06",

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
      firstDay: "2027-02-06",
      lastDay: "2027-02-07",
      // 早朝待機の折りたたみの上に出す案内
      lead: "札幌～小樽築港は片道で50分～30分、800円かかります。",
      // 早朝待機。start は日の出時刻の目安、image は2027の公式の待機列形成場所の案内図で出典は source
      wait: {
        start: "06:00",
        label: "早朝待機",
        summary: "早朝待機について",
        image: "assets/2027/img/souchou.webp",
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
      firstDay: "2027-02-04",
      lastDay: "2027-02-07",
      official: true,
      note: "グッズ販売・展示など：北3条交差点広場（西）<br>マルシェ：憩いの空間（北1東）<br>開催時間は未発表。予定は変更になる可能性があります。",
      links: [
        { label: "会場一覧（公式）", url: "https://snowmiku.com/2027/info-venue.html" },
        { label: "広場マップ（札幌駅前通まちづくり）", url: "https://www.sapporo-chikamichi.jp/guide/" },
      ],
    },
    {
      id: "hmv-popup",
      title: "HMV<wbr>ポップ<wbr>アップ",
      letter: "F",
      name: "HMV 札幌ステラプレイス",
      short: "HMV",
      area: "札幌駅",
      address: "札幌駅直結「札幌ステラプレイス」4F（イースト）",
      addressOnly: true,
      station: "JR「札幌駅」／地下鉄「さっぽろ駅」",
      price: "無料",
      theme: "rose",
      days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07"],
      // 店舗の営業時間（2026-12-10に公式ページで確認）
      start: "10:00",
      end: "20:00",
      range: true,
      firstDay: "2027-02-04",
      lastDay: "2027-02-28", // カレンダーの日付の外なので、枠にバッジは出ない
      official: true,
      period: "2027年2月4日（木）～2027年2月28日（日）",
      note: "時間は店舗の営業時間。<br>東京：HMV&BOOKS SHIBUYA　2月12日（金）～2月28日（日）<br>兵庫：HMV 阪急西宮ガーデンズ　2月12日（金）～2月28日（日）",
      links: [{ label: "HMVの告知", url: "https://www.hmv.co.jp/news/article/261116125/" }],
    },
    {
      id: "skytown",
      title: "雪ミク<wbr>スカイ<wbr>タウン",
      letter: "G",
      name: "新千歳空港",
      short: "スカイタウン",
      area: "新千歳空港",
      address: "新千歳空港 国内線ターミナルビル4F（オアシス・パーク内）",
      addressOnly: true,
      station: "JR「新千歳空港駅」",
      theme: "sky",
      days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07"],
      start: "09:00",
      end: "19:00",
      range: true,
      official: true,
      // 常設なので、日付の並びではなく会期の欄に出す
      period: "年中無休",
    },
    {
      id: "ginkasai",
      title: "初音<wbr>銀華祭 <wbr>2027",
      // 予定カードが小さくてタイトルが収まらないときに出す短いタイトル
      minTitle: "銀華祭",
      letter: "H",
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
});
