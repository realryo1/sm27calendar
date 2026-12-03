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
    // ウイングベイ。左に5番街2F 物販エリア、右に3番街2F 展示エリアを横に並べた（2つの位置関係は表していない）。
    // 5番街は公式の会場マップ（1500×1072）の座標をそのまま使う。ブースはどれも同じ大きさなので、
    // 縦長の22・横長の26〜28・斜めの25は、位置だけ合わせてほかと同じ縦長の四角にした。
    // 3番街は公式の会場マップ（1500×858）の座標を右へ1157、下へ90ずらしたもの。床の形は四角を組み合わせて近づけた
    {
      id: "wingbay",
      label: "ウイングベイ",
      sub: "5番街2F・3番街2F",
      view: [364, 201, 3500, 2000],
      tile: [100, 100],
      areas: [
        // 5番街2F 物販エリア
        // 部屋の外（右上の切り欠きと、右の斜めの壁の外）
        { kind: "shop", x: 3075, y: 1450, w: 325, h: 200, label: ["雪ミク", "スカイタウン"], size: 17 },
        { kind: "facility", spot: "nendo", x: 3075, y: 1300, w: 325, h: 125, label: ["ねんどろいど", "引換所"], size: 15 },
        { kind: "official", spot: "official", x: 3075, y: 625, w: 325, h: 650, label: ["公式物販"], size: 24 },
        { kind: "entrance", x: 3075, y: 475, w: 250, h: 50, label: ["出入口"], size: 15 },
        { kind: "entrance", x: 2125, y: 475, w: 250, h: 50, label: ["出入口"], size: 15 },
        // 3番街2F 展示エリア
        { kind: "gacha", x: 1230, y: 870, w: 175, h: 26, label: ["カプセルトイ"], size: 13 },
        { kind: "facility", x: 1160, y: 570, w: 69, h: 95, label: ["クローク", "受付"], size: 12 },
        { kind: "workshop", x: 930, y: 570, w: 143, h: 143, label: ["ワーク", "ショップ"], size: 20 },
        { kind: "facility", x: 880, y: 500, w: 175, h: 71, label: ["男性更衣室"], size: 14 },
        { kind: "facility", x: 470, y: 420, w: 174, h: 82, label: ["女性更衣室"], size: 14 },
        { kind: "entrance", x: 310, y: 960, w: 143, h: 42, label: ["↑出口"], size: 15 },
        { kind: "entrance", x: 1250, y: 980, w: 140, h: 42, label: ["↓入口"], size: 15 },
      ],
      // エディタ（tools/goodsmap-editor.html）でまとめて動かすグループ（"b"＋ブースの番号、"a"＋areas の番号、"l"＋lines の番号）。マップの表示には使わない
      groups: [
        ["b11", "b12", "b16", "b17"],
        ["b9", "b10", "b14", "b15"],
        ["b20", "b21", "b23", "b24"],
        ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
        ["b8", "b13"],
        ["b18", "b19", "b22"],
        ["b26", "b27", "b28"],
      ],
      lines: [
        { points: [[1900, 550], [3425, 550], [3425, 1675], [2400, 1675], [2400, 1400], [2150, 1400], [2150, 975]] },
        { points: [[1750, 650], [1970, 780], [2150, 975]], arc: true },
        { points: [[1750, 650], [1900, 650], [1900, 550]] },
      ],
      booths: {
        1: [2900, 1375], 2: [2900, 1250], 3: [2900, 1125], 4: [2900, 1000], 5: [2900, 875], 6: [2900, 750], 7: [2900, 625],
        8: [2725, 1300], 9: [2725, 1075], 10: [2725, 950], 11: [2725, 750], 12: [2725, 625],
        13: [2600, 1300], 14: [2600, 1075], 15: [2600, 950], 16: [2600, 750], 17: [2600, 625],
        18: [2425, 1175], 19: [2425, 1050], 20: [2425, 750], 21: [2425, 625],
        22: [2300, 1050, 100, 225], 23: [2300, 750], 24: [2300, 625],
        25: [2040, 690, 100, 225, -45],
        // 上の段は公式の横長の四角のまん中にそろえる（28を左へ寄せると、大きくしたときに1との間が狭くなる）
        26: [2425, 1550, 225, 100], 27: [2675, 1550], 28: [2800, 1550],
      },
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
