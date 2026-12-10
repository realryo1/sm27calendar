// グッズ・出展ブースマップのデータ（2027年）。SNOW MIKU 2027 公式サイトの「会場一覧」「ウイングベイ小樽」から、事実（日時・場所）だけを書き写したもの。
// 出展ブースの内容は未発表（番号と位置だけ。一覧はねんどろいど引換所だけ入れた）。グッズは公式のグッズ一覧のライブグッズ5点とアルバム2点、HMVの販売ページのねんどろいど1点、HMVのポップアップショップのオリジナルグッズ3点。公開されたらbooths・goodsを足す（書き方は前年の見本 archive/goods/data-2026fix.js と同じ）。
// 公式の画像（会場マップ）は使わない。マップは位置関係（事実）だけを使い、map/map.js が SVG で描く。グッズ（goods/）とマップ（map/）が読む。
//
// floors: ページ上部のタブ。1つ目が開いたときのマップ。
//   ウイングベイは、公式の会場マップ（event-wingbay.html。2026-12-03）の5番街2F 物販エリアと3番街2F 展示エリア。
//   チ・カ・ホは、札幌駅前通まちづくりの広場マップで見た位置関係（北3条交差点広場（西）は南側の通路、憩いの空間 北1東は北側の通路）。
window.TT_GOODS = {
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
  // floor があれば、そのフロアの会場マップの左上の「i」にも出す
  officialMap: [
    { floor: "wingbay", label: "ウイングベイ小樽の会場マップ（公式）", url: "https://snowmiku.com/2027/event-wingbay.html" },
    { floor: "chikaho", label: "チ・カ・ホの広場マップ", url: "https://www.sapporo-chikamichi.jp/guide/" },
  ],

  // グッズの情報元（お品書き・告知）。書き方は archive/goods/data-2026fix.js と同じ。企業のお品書きが出たら maker を足す。
  // 公式のグッズ一覧は2026-11-19に公開
  notices: [
    { id: "official", kind: "official", label: "公式のグッズ一覧", url: "https://snowmiku.com/2027/goods.html" },
    { id: "hmv-news", kind: "maker", booth: "n1", label: "HMVの販売ページ（ねんどろいど）", url: "https://www.hmv.co.jp/news/article/261028138/#figure" },
    { id: "hmv-popup", kind: "maker", label: "HMVのポップアップショップ告知", url: "https://www.hmv.co.jp/news/article/261116125/", date: "2026-12-10" },
  ],

  // 会場の外のポップアップショップ。グッズは goods に floor: "popup" で入れる
  popup: {
    title: "SNOW MIKU 2027 × HMV POP UP SHOP",
    open: true,
    lines: [
      "HMV 札幌ステラプレイス（4F）：2/4（木）～2/28（日）、10:00～20:00",
      "HMV&BOOKS SHIBUYA：2/12（金）～2/28（日）",
      "HMV 阪急西宮ガーデンズ：2/12（金）～2/28（日）",
      "入場無料。オフィシャルグッズも一部扱う予定",
      "購入特典：「初音ミク」関連商品を3,900円（税込）以上買うと、ミニチケット風カード1枚（1会計につき1枚、なくなり次第終了）",
      "AR企画：アプリ「COCOAR」で店舗ごとのフォトフレーム",
      "取り置き・取り寄せ不可",
    ],
    links: [{ label: "HMVの告知", url: "https://www.hmv.co.jp/news/article/261116125/" }],
  },

  // ライブ（SNOW MIKU LIVE! 2027）のグッズ。グッズは goods に floor: "live" で入れ、places に売る場所（ライブ会場は live、チ・カ・ホは chikaho など）。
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

  // 売り場の名前（品名の前のタグ）。タグとカードの中の品は、この順に並べる（../js/catalog.js の TAG_ORDER）
  places: { wingbay: "小樽", chikaho: "チカホ", hmv: "HMV", skytown: "空港", live: "ライブ会場" },
  // 会場で売る売り場（places のキー）。ここにある売り場の品は販売として出し、ほかの売り場だけの品はブースの展示・体験として出す
  onSite: ["wingbay", "chikaho"],
  // 「売り場の記載がないグッズ」（会場で売るのにブース・公式物販・ライブ物販のどれでもない品）のカードの説明
  looseLead: "公式のグッズ一覧ではウイングベイで扱うとあるものの、売り場が書かれていません。",

  // 会場マップのタブの先頭に出す周辺の地図（OpenStreetMap）。bbox は開いたときの範囲 [西, 南, 東, 北]（札幌市部。小樽のピンは外にあり、動かすと見られる）。
  // pins は会場のピン（letter はカレンダーの会場の記号、theme はカレンダーの列色（data.js の theme と揃える）、at は [緯度, 経度]、labelY は文字だけ上下にずらす px）。
  // ウイングベイ・Zepp・クラーク会館はOSM（Nominatim）の座標。SYNC north とチ・カ・ホの2か所はOSMに無く、ユーザーが地図で確かめて教えてくれた座標（2026-11-22）。ステラプレイスもユーザーが教えてくれた座標（2026-12-10）
  osm: {
    label: "地図",
    bbox: [141.330, 43.032, 141.388, 43.074],
    pins: [
      { letter: "A", theme: "pink", name: "ウイングベイ小樽", at: [43.18391, 141.02273] },
      { letter: "B", theme: "violet", name: "Zepp Sapporo", at: [43.04935, 141.35316] },
      { letter: "C", theme: "orange", name: "SYNC north", at: [43.057105, 141.350519] },
      { letter: "D", theme: "teal", name: "チ・カ・ホ 北3条交差点広場（西）", at: [43.064278, 141.35084], labelY: -8 },
      { letter: "D", theme: "teal", name: "チ・カ・ホ 憩いの空間（北1東）", at: [43.062695, 141.351727], labelY: 8 },
      { letter: "F", theme: "rose", name: "HMV 札幌ステラプレイス", at: [43.067868, 141.352143] },
      { letter: "G", theme: "gold", name: "北海道大学 クラーク会館", at: [43.06962, 141.34344], labelY: -10 },
    ],
  },

  floors: [
    // ウイングベイ。上に3番街2F 展示エリア、まん中に2Fの全体図（images）、下に5番街2F 物販エリアを縦に並べた。
    // 2つのエリアが2Fのどこにあるかは、全体図の上のピンクの枠と線（lines の accent）で示す。
    // 床と部屋の形は壁（lines）で描き、ブースの大きさはふつう tile。縦長の22・横長の26・斜めの25だけ、そのブースの大きさ・角度を書いた
    {
      id: "wingbay",
      label: "ウイングベイ",
      sub: "5番街2F・3番街2F",
      bg: "#ffffff",
      // 開いたときに右へ90度回す回数（2：5番街2F 物販エリアを上にする。横長の画面では、さらに90度回して横長にする）
      turn: 2,
      view: [200, 200, 2000, 2900],
      tile: [100, 100],
      areas: [
        // 5番街2F 物販エリア
        // 部屋の外（右上の切り欠きと、右の斜めの壁の外）
        { kind: "shop", x: 1650, y: 2850, w: 325, h: 200, label: ["雪ミク", "スカイタウン"], size: 39 },
        { kind: "facility", spot: "nendo", x: 1650, y: 2700, w: 325, h: 125, label: ["ねんどろいど", "引換所"], size: 39 },
        { kind: "official", spot: "official", x: 1650, y: 2025, w: 325, h: 650, label: ["公式物販"], size: 39 },
        { kind: "entrance", x: 1650, y: 1915, w: 250, h: 70, label: ["出入口"], size: 39 },
        { kind: "entrance", x: 700, y: 1915, w: 250, h: 70, label: ["出入口"], size: 39 },
        // 3番街2F 展示エリア
        { kind: "gacha", x: 1775, y: 805, w: 320, h: 95, label: ["カプセルトイ"], size: 39 },
        { kind: "facility", x: 1625, y: 455, w: 145, h: 145, label: ["クローク", "受付"], size: 35 },
        { kind: "workshop", x: 1325, y: 455, w: 225, h: 195, label: ["ワーク", "ショップ"], size: 35 },
        { kind: "facility", x: 1250, y: 355, w: 270, h: 90, label: ["男性更衣室"], size: 35 },
        { kind: "facility", x: 655, y: 230, w: 245, h: 115, label: ["女性更衣室"], size: 35 },
        { kind: "entrance", x: 1775, y: 1040, w: 250, h: 70, label: ["出口"], size: 39 },
        { kind: "entrance", x: 400, y: 1040, w: 250, h: 70, label: ["入口"], size: 39 },
        { kind: "exhibit", spot: "exhibit", x: 500, y: 600, w: 625, h: 225, label: ["主催展示？"], size: 39 },
        { kind: "exhibit", x: 1370, y: 1285, w: 235, h: 80, label: ["展示"], size: 39 },
        { kind: "market", x: 1845, y: 1465, w: 165, h: 110, label: ["物販"], size: 39 },
        { kind: "text", x: 900, y: 900, w: 550, h: 275, label: ["3番街2F", "展示エリア"], size: 70, color: "#4f458f" },
        { kind: "text", x: 850, y: 1675, w: 700, h: 225, label: ["5番街2F 物販エリア"], size: 70, color: "#dd67e2" },
      ],
      // エディタ（tools/map-editor.html）でまとめて動かすグループ（"b"＋ブースの番号、"a"＋areas の番号、"l"＋lines の番号）。マップの表示には使わない
      groups: [
        ["a0", "a1", "a2", "a3", "a4", "l4", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11", "b12", "b13", "b14", "b15", "b16", "b17", "b18", "b19", "b20", "b21", "b22", "b23", "b24", "b25", "b26", "b27", "b28"],
        ["i0", "a13", "a14"],
        ["a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12", "l1", "l2", "l0", "l3", "l5"],
      ],
      lines: [
        { points: [[300, 550], [650, 550], [650, 225]], under: true },
        { points: [[950, 225], [950, 350], [1525, 350], [1525, 450], [1775, 450], [1775, 800], [2100, 800], [2100, 1075], [1475, 1075], [1475, 875], [875, 875], [875, 1075], [300, 1075], [300, 550], [650, 550], [650, 225]], closed: true, under: true, fill: "#f8f5ff" },
        // 2Fの全体図（images）の中で、上の3番街・下の5番街の場所を示す枠と、それぞれの図へ結ぶ線
        { points: [[300, 225], [2100, 225], [2100, 1075], [1475, 1075], [1475, 875], [875, 875], [875, 1075], [300, 1075]], width: 10, closed: true, under: true, color: "#4f458f" },
        { points: [[1250, 450], [1525, 450]], under: true },
        { points: [[525, 1950], [2000, 1950], [2000, 3075], [975, 3075], [975, 2800], [725, 2800], [725, 2375], [400, 2050], [525, 2050]], width: 10, closed: true, under: true, color: "#dd67e2", fill: "#fdf2f9" },
        { points: [[650, 350], [900, 350]] },
      ],
      // 3番街と5番街の間に置く2Fの全体図（公式のフロアマップから2Fを切り抜いてロゴを除いたもの。document/technicalSpec.md の 4.3）
      images: [
        { src: "assets/2027/img/wingbay2F.svg", x: 20, y: 1200, w: 2755, h: 442.51, under: true, alt: "ウイングベイ小樽2Fの全体図", credit: "全体図：ウイングベイ小樽 フロアマップ", source: "https://wingbay-otaru.co.jp/floor/" },
      ],
      booths: {
        1: [1475, 2775], 2: [1475, 2650], 3: [1475, 2525], 4: [1475, 2400], 5: [1475, 2275], 6: [1475, 2150], 7: [1475, 2025],
        8: [1300, 2700], 9: [1300, 2475], 10: [1300, 2350], 11: [1300, 2150], 12: [1300, 2025],
        13: [1175, 2700], 14: [1175, 2475], 15: [1175, 2350], 16: [1175, 2150], 17: [1175, 2025],
        18: [1000, 2575], 19: [1000, 2450], 20: [1000, 2150], 21: [1000, 2025],
        22: [875, 2450, 100, 225], 23: [875, 2150], 24: [875, 2025],
        25: [610, 2100, 100, 225, -45],
        // 上の段は公式の横長の四角のまん中にそろえる（28を左へ寄せると、大きくしたときに1との間が狭くなる）
        26: [1000, 2950, 225, 100], 27: [1250, 2950], 28: [1375, 2950],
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
    // 公式物販（グッズは goods に floor: "official" で入れる）。lead はグッズのページのカードの説明
    official: { title: "公式物販", official: true, lead: "ウイングベイ小樽5番街2Fの公式物販で販売予定の商品です。" },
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
    { id: "live-penlight", maker: "公式", name: "ペンライト", price: 4000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-penlight.html" },
    { id: "live-happi", maker: "公式", name: "ハッピ", price: 7000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-happi.html" },
    { id: "live-ringlight", maker: "公式", name: "リングライト", price: 1500, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-ringlight.html" },
    { id: "live-towel", maker: "公式", name: "マフラータオル", price: 2300, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-towel.html" },
    { id: "live-tshirt", maker: "公式", name: "Tシャツ（M・L・XL・XXL）", price: 4000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-t-shirt.html" },
    // 公式物販：アルバム（KARENT。1/27発売。アニメイト・HMV・Amazon・雪ミクスカイタウンなどと、2/6・2/7の公式物販で売る）
    { id: "karent-cd", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（限定盤）", price: 2800, places: ["wingbay", "hmv", "skytown"], floor: "official", url: "https://snowmiku.com/2027/goods-detail_karent-cd.html" },
    { id: "karent-cd-limited", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（2層アクリルボード付限定盤）", price: 5550, places: ["wingbay", "hmv", "skytown"], floor: "official", url: "https://snowmiku.com/2027/goods-detail_karent-cd-limited.html" },
    // HMVのポップアップショップのオリジナルグッズ
    { id: "hmv-shikishi", maker: "HMV", name: "クリア色紙（ランダム全11種）", price: 800, places: [], floor: "popup", src: ["hmv-popup"] },
    { id: "hmv-carabiner", maker: "HMV", name: "アクリルカラビナ（全6種）", price: 1500, unit: "各", places: [], floor: "popup", src: ["hmv-popup"] },
    { id: "hmv-strap", maker: "HMV", name: "チャーム付きストラップ", price: 1200, places: [], floor: "popup", src: ["hmv-popup"] },
  ],
};
