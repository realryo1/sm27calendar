// グッズ・出展ブースマップのデータ（2027年）。SNOW MIKU 2027 公式サイトの「会場一覧」「ウイングベイ小樽」から、事実（日時・場所）だけを書き写したもの。
// 出展ブースの内容は未発表（番号と位置だけ。一覧はねんどろいど引換所だけ入れた）。グッズは公式のグッズ一覧のライブグッズ5点とアルバム2点、HMVの販売ページのねんどろいど1点。公開されたらbooths・goodsを足す（書き方は前年の見本 archive/goods/data-2026fix.js と同じ）。
// 公式の画像（会場マップ）は使わない。マップは位置関係（事実）だけを使い、../map/map.js が SVG で描く。
//
// floors: ページ上部のタブ。1つ目が開いたときのマップ。
//   ウイングベイは、公式の会場マップ（event-wingbay.html。2026-12-03）の5番街2F 物販エリアと3番街2F 展示エリア。
//   チ・カ・ホは、札幌駅前通まちづくりの広場マップで見た位置関係（北3条交差点広場（西）は南側の通路、憩いの空間 北1東は北側の通路）。
window.GM_DATA = {
  year: 2027,
  // データを書き写した日（公式サイトを見た日）
  updated: "2026-12-03",

  event: {
    name: "SNOW MIKU 2027",
    venue: "ウイングベイ小樽・チ・カ・ホ",
  },

  priceNote: "価格は税込。",

  sources: [
    { label: "SNOW MIKU 2027公式サイト", url: "https://snowmiku.com/2027/info-venue.html" },
  ],
  officialMap: [
    { label: "ウイングベイ小樽の会場マップ（公式）", url: "https://snowmiku.com/2027/event-wingbay.html" },
    { label: "チ・カ・ホの広場マップ", url: "https://www.sapporo-chikamichi.jp/guide/" },
  ],

  // グッズの情報元（お品書き・告知）。書き方は archive/goods/data-2026fix.js と同じ。企業のお品書きが出たら maker を足す。
  // 公式のグッズ一覧は2026-11-19に公開
  notices: [
    { id: "official", kind: "official", label: "公式のグッズ一覧", url: "https://snowmiku.com/2027/goods.html" },
    { id: "hmv-news", kind: "maker", booth: "n1", label: "HMVの販売ページ（ねんどろいど）", url: "https://www.hmv.co.jp/news/article/261028138/#figure" },
  ],

  // ライブ（SNOW MIKU LIVE! 2027）のグッズ。グッズは goods に floor: "ライブ物販" で入れ、places に売る場所（ライブ会場は live、チ・カ・ホは chikaho など）。
  live: {
    title: "SNOW MIKU LIVE! 2027",
    // カードを初めから開いておく（グッズが少ないうちだけ。増えたら消す）
    open: true,
    lines: [
      "会場：Zepp Sapporo（2/5〜2/7）",
      "事前物販：11/20〜12/21",
      "配送・受け取り：1/28から順次",
    ],
    links: [
      { label: "グッズ一覧（公式）", url: "https://snowmiku.com/2027/goods.html" },
      { label: "HMVの販売ページ", url: "https://www.hmv.co.jp/news/article/261028138/" },
    ],
  },

  // 売り場の名前（品名の前のタグ）
  places: { wingbay: "小樽", chikaho: "チカホ", hmv: "HMV", skytown: "空港", live: "ライブ会場" },

  // 会場マップのタブの先頭に出す周辺の地図（OpenStreetMap）。bbox は開いたときの範囲 [西, 南, 東, 北]（札幌市部。小樽のピンは外にあり、動かすと見られる）。
  // pins は会場のピン（letter はカレンダーの会場の記号、theme はカレンダーの列色（data.js の theme と揃える）、at は [緯度, 経度]）。
  // ウイングベイ・Zepp・クラーク会館はOSM（Nominatim）の座標。SYNC north とチ・カ・ホの2か所はOSMに無く、ユーザーが地図で確かめて教えてくれた座標（2026-11-22）
  osm: {
    label: "地図",
    bbox: [141.291, 43.028, 141.415, 43.074],
    pins: [
      { letter: "A", theme: "pink", name: "ウイングベイ小樽", at: [43.18391, 141.02273] },
      { letter: "B", theme: "violet", name: "Zepp Sapporo", at: [43.04935, 141.35316] },
      { letter: "C", theme: "orange", name: "SYNC north", at: [43.057105, 141.350519] },
      { letter: "D", theme: "teal", name: "チ・カ・ホ 北3条交差点広場（西）", at: [43.064278, 141.35084] },
      { letter: "D", theme: "teal", name: "チ・カ・ホ 憩いの空間（北1東）", at: [43.062695, 141.351727] },
      { letter: "F", theme: "gold", name: "北海道大学 クラーク会館", at: [43.06962, 141.34344] },
    ],
  },

  floors: [
    // 5番街2F 物販エリア。公式の会場マップ（1500×1072）の座標をそのまま使う。ブースはどれも同じ大きさなので、
    // 縦長の22・横長の26〜28・斜めの25は、位置だけ合わせてほかと同じ縦長の四角にした
    {
      id: "wb-5-2f",
      label: "5番街2F",
      sub: "物販",
      view: [364, 201, 873, 677],
      tile: [43, 63],
      areas: [
        // 部屋の外（右上の切り欠きと、右の斜めの壁の外）
        { kind: "void", x: 965, y: 196, w: 280, h: 176 },
        { kind: "void", x: 1097, y: 372, w: 148, h: 268 },
        { kind: "shop", x: 394, y: 231, w: 174, h: 102, label: ["雪ミク", "スカイタウン"], size: 17 },
        { kind: "facility", spot: "nendo", x: 394, y: 352, w: 174, h: 63, label: ["ねんどろいど", "引換所"], size: 15 },
        { kind: "official", spot: "official", x: 394, y: 432, w: 174, h: 372, label: ["公式物販"], size: 24 },
        { kind: "entrance", x: 437, y: 840, w: 132, h: 38, label: ["出入口"], size: 15 },
        { kind: "entrance", x: 966, y: 840, w: 133, h: 38, label: ["出入口"], size: 15 },
      ],
      booths: {
        1: [619, 314], 2: [619, 386], 3: [619, 457], 4: [619, 528], 5: [619, 600], 6: [619, 671], 7: [619, 742],
        8: [712, 361], 9: [712, 479], 10: [712, 550], 11: [712, 669], 12: [712, 740],
        13: [762, 361], 14: [762, 479], 15: [762, 550], 16: [762, 669], 17: [762, 740],
        18: [855, 432], 19: [855, 503], 20: [855, 669], 21: [855, 740],
        22: [905, 468], 23: [905, 669], 24: [905, 740],
        25: [1100, 655],
        // 上の段は公式の横長の四角のまん中にそろえる（28を左へ寄せると、大きくしたときに1との間が狭くなる）
        26: [858, 222], 27: [751, 222], 28: [680, 222],
      },
    },
    // 3番街2F 展示エリア。公式の会場マップ（1500×858）の座標をそのまま使う。床の形は四角を組み合わせて近づけた
    {
      id: "wb-3-2f",
      label: "3番街2F",
      sub: "展示",
      view: [140, 120, 1230, 660],
      tile: [43, 63],
      areas: [
        { kind: "exhibit", spot: "exhibit", x: 155, y: 167, w: 365, h: 151 },
        { kind: "exhibit", spot: "exhibit", x: 973, y: 167, w: 380, h: 151 },
        { kind: "exhibit", spot: "exhibit", x: 375, y: 318, w: 978, h: 222, label: ["展示エリア"], size: 36 },
        { kind: "exhibit", spot: "exhibit", x: 375, y: 540, w: 742, h: 143 },
        { kind: "gacha", x: 201, y: 282, w: 175, h: 26, label: ["カプセルトイ"], size: 13 },
        { kind: "facility", x: 380, y: 514, w: 59, h: 95, label: ["クローク", "受付"], size: 12 },
        { kind: "workshop", x: 523, y: 465, w: 143, h: 143, label: ["ワーク", "ショップ"], size: 20 },
        { kind: "facility", x: 540, y: 612, w: 175, h: 71, label: ["男性更衣室"], size: 14 },
        { kind: "facility", x: 943, y: 683, w: 174, h: 82, label: ["女性更衣室"], size: 14 },
        { kind: "entrance", x: 215, y: 125, w: 143, h: 42, label: ["↑出口"], size: 15 },
        { kind: "entrance", x: 1137, y: 125, w: 140, h: 42, label: ["↓入口"], size: 15 },
      ],
      booths: {},
    },
    {
      id: "chikaho",
      label: "チ・カ・ホ",
      view: [0, 0, 1200, 500],
      tile: [70, 60],
      areas: [
        { kind: "facility", x: 0, y: 200, w: 1200, h: 100, label: ["← さっぽろ駅　札幌駅前通地下歩行空間（チ・カ・ホ）　大通駅 →"], size: 20 },
        { kind: "goods", spot: "chikaho-goods", x: 100, y: 320, w: 300, h: 150, label: ["北3条交差点広場", "（西）"], size: 22 },
        { kind: "marche", spot: "chikaho-marche", x: 560, y: 40, w: 440, h: 140, label: ["憩いの空間", "（北1東）"], size: 24 },
      ],
      booths: {},
    },
  ],

  spots: {
    wingbay: {
      title: "ウイングベイ小樽",
      lines: [
        "2/6（土）・2/7（日）　10:00〜17:00（最終入場16:30）、入場無料",
        "場所は5番街2F・3番街2F ほか",
        "各種展示、ワークショップ、出展ブース、ステージ企画、グッズ販売コーナーなど",
        "物販は5番街2F、展示は3番街2F。出展ブースの内容は未発表",
      ],
      links: [{ label: "ウイングベイ小樽（公式）", url: "https://snowmiku.com/2027/event-wingbay.html" }],
    },
    exhibit: {
      title: "主催展示",
      lines: ["3番街2Fの展示エリア", "テーマ「ひみつの☆めたもる」の展示や、参加型の展示、関連作品の紹介"],
      links: [{ label: "主催展示（公式）", url: "https://snowmiku.com/2027/event-wingbay.html#event-wingbay-exhibition" }],
    },
    nendo: { title: "ねんどろいど引換所", booths: ["n1"] },
    official: { title: "公式物販", official: true },
    "chikaho-goods": {
      title: "チ・カ・ホ：グッズ販売・展示など",
      lines: ["場所は北3条交差点広場（西）", "2/4（木）〜2/7（日）。時間と内容は未発表"],
      links: [
        { label: "会場一覧（公式）", url: "https://snowmiku.com/2027/info-venue.html" },
        { label: "チ・カ・ホの広場マップ", url: "https://www.sapporo-chikamichi.jp/guide/" },
      ],
    },
    "chikaho-marche": {
      title: "チ・カ・ホ：マルシェ",
      lines: ["場所は憩いの空間（北1東）", "2/4（木）〜2/7（日）。時間と内容は未発表"],
      links: [
        { label: "会場一覧（公式）", url: "https://snowmiku.com/2027/info-venue.html" },
        { label: "チ・カ・ホの広場マップ", url: "https://www.sapporo-chikamichi.jp/guide/" },
      ],
    },
  },

  // 出展ブースは未発表。ねんどろいど引換所だけ、HMVの販売ページ（2026-11-20）で分かったので入れる
  booths: [
    {
      no: "n1",
      label: "引換所",
      name: "ねんどろいど引換所",
      org: "株式会社グッドスマイルカンパニー",
      notes: [
        "ウイングベイ小樽（5番街2F）の特設引換所。2/6（土）・2/7（日）10:00〜17:00",
        "事前先着販売（エンタGO）。12/5（土）12:00から、数量に達し次第終了。お一人様1つまで",
      ],
      links: [{ label: "エンタGOで購入 ※12月5日(土)12時から", url: "https://enta-go.com/shop/event/SM2027" }],
    },
  ],
  goods: [
    // ねんどろいど引換所：HMVの販売ページ。エンタGOで事前先着販売し、会場の特設引換所で渡す
    { id: "nendoroid-miku", booth: "n1", maker: "株式会社グッドスマイルカンパニー", name: "ねんどろいど 初音ミク Snow Metamorph Ver.", price: 8300, note: "予約", places: ["wingbay"], url: "https://enta-go.com/shop/event/SM2027" },
    // ライブ物販：公式のグッズ一覧（2026-11-19公開。一覧の表示は株式会社ローソンエンタテインメント）。
    // 事前通販（ライブグッズ）：11/20〜12/21の予約（HMV&BOOKS online・@Loppi・HMV店舗）、価格は税込。
    { id: "live-penlight", maker: "公式", name: "ペンライト", price: 4000, note: "予約", places: [], floor: "ライブ物販", url: "https://snowmiku.com/2027/goods-detail_live-penlight.html" },
    { id: "live-happi", maker: "公式", name: "ハッピ", price: 7000, note: "予約", places: [], floor: "ライブ物販", url: "https://snowmiku.com/2027/goods-detail_live-happi.html" },
    { id: "live-ringlight", maker: "公式", name: "リングライト", price: 1500, note: "予約", places: [], floor: "ライブ物販", url: "https://snowmiku.com/2027/goods-detail_live-ringlight.html" },
    { id: "live-towel", maker: "公式", name: "マフラータオル", price: 2300, note: "予約", places: [], floor: "ライブ物販", url: "https://snowmiku.com/2027/goods-detail_live-towel.html" },
    { id: "live-tshirt", maker: "公式", name: "Tシャツ（M・L・XL・XXL）", price: 4000, note: "予約", places: [], floor: "ライブ物販", url: "https://snowmiku.com/2027/goods-detail_live-t-shirt.html" },
    // 公式物販：アルバム（KARENT。1/27発売。アニメイト・HMV・Amazon・雪ミクスカイタウンなどと、2/6・2/7の公式物販で売る）
    { id: "karent-cd", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（限定盤）", price: 2800, places: ["wingbay", "hmv", "skytown"], floor: "公式物販", url: "https://snowmiku.com/2027/goods-detail_karent-cd.html" },
    { id: "karent-cd-limited", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（2層アクリルボード付限定盤）", price: 5550, places: ["wingbay", "hmv", "skytown"], floor: "公式物販", url: "https://snowmiku.com/2027/goods-detail_karent-cd-limited.html" },
  ],
};
