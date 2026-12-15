// SNOW MIKU 2027 の年固有データ（カレンダー・雪ミク電車・マップ・グッズを一元化）。window.TT_YEAR。
// 年に関係ない設定は assets/js/config.js、市電の停留場座標と位置計算は assets/js/train.js、
// 配色・テーマ色は assets/2027/theme.css にある。年が変わったら assets/2027/ ごと作り直す。
// 画像などのパスはサイトの一番上（website/）から書く（年ごとの画像は assets/2027/img/）。
//
// 構造：
//   year / updated : 開催年・公式情報の確認日
//   event          : イベント共通情報（サイト名・会場名・免責・凡例・入れ直し案内画像）
//   calendar       : カレンダー（時間帯・日付・イベント一覧）
//   train          : 雪ミク電車（文言・ダイヤ画像・運行期間・祝日・時刻表・路線図ピン）
//   map            : 周辺地図（osm）・会場マップ（floors・spots）・公式マップリンク
//   goods          : グッズ一覧（items）・出展ブース（booths）・売り場・情報元（notices）
window.TT_YEAR = {
  year: 2027,
  // グッズ・マップなどの公式情報を確認した日
  updated: "2026-12-03",

  // イベント共通情報。サイト名を変えるときは index.html の title / meta も合わせて直す
  event: {
    name: "SNOW MIKU 2027",
    venue: "ウイングベイ小樽・チ・カ・ホ",
    disclaimer: "本サイトは非公式です。<br>このページの問い合わせはx.com/realryo1にお願いします。<br>情報の正確性には留意していますが、最終的な判断は利用者が行ってください。<br><br>「非公式」表示のイベントはファンが主催するもので、公式イベントではありません。<br><br>・初音銀華祭2027<br>・SNOW MIKU Chronicle 2027<wbr>「TO THE STARRY SNOWY TOWN」",
    // 凡例。mark は calendar/app.js の描き分けキー（badge 系は badges の名前、open / wait は帯の色見本）。今の画面に出ているものだけ載せる
    legend: [
      { mark: "fan", text: "非公式（ファン主催・公式とは無関係）" },
      { mark: "open", text: "開場〜開演" },
      { mark: "wait", text: "早朝待機（前年参考）" },
    ],
    // iOS旧版PWA入れ直し案内の比較画像（pwa.js）
    reinstallImage: "assets/2027/img/irenaoshi.webp",
  },

  // ---------- カレンダー ----------
  // days: 予定のある日。firstDay / lastDay: 会期の初日・最終日（"YYYY-MM-DD"）。その日の予定の枠に「初日」「最終日」を出す
  // from / to: 表示する日より長く続く予定の会期（"YYYY-MM-DD"）。days・firstDay・lastDay と、会期の文字（period）を自動で作る。
  //   雪ミク電車（live）は train.period を会期にし、公演の dayType（"weekday" / "holiday"）で平日・土日祝（train.holidays）に振り分ける。
  //   days も from / to も書かない予定は、表示する日すべてに出す。period を書けば、自動の会期の文字の代わりに出す
  // 時刻は "HH:MM"（24時間表記）。tentative: true は公式未発表で仮置きした時間、"end" は終演のみ仮。
  // sessions: 公演ごとの違いだけを子要素に書く（読み込み時に共通項目と合成して、公演ごとの予定に展開する）
  // price: 値段。文字列、または複数行にしたいときは文字列の配列（会場カードの「最寄り」の下に出る）
  // preview: true の予定は、URLに ?preview があるときだけ出す（公開前の確認用。このファイルの最後で外す）
  // wait.start: 早朝待機の開始目安＝日の出時刻（グラデーション用の内部値。時刻は画面に表示しない）、lastEntry: 最終入場、marks: 時刻の目印線。
  calendar: {
    // 表示する時間帯（時）
    range: { start: 6, end: 23 },
    // 表示する日（"YYYY-MM-DD"）。日付・曜日の表記は calendar/app.js が作る
    days: ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08"],
    // URLの#日付やイベント当日でないとき（開催前など）に最初に表示する日
    defaultDay: "2027-02-06",
    // 会場情報（letter / place / floor / address / station / theme / official）も各予定に直接書く。letter は会場の識別・並び順・記号で、同じ会場の予定は letter を揃える。
    // official：公式なら true、ファン主催の非公式イベントなら false（列・カードの「非公式」表示はこれで決める）。
    // title：会場カードの見出しと予定の名前。shortTitle：列の見出しと、予定に title が入りきらないときの短い名前。
    // place：場所の名前（会場カードの見出しに添える）。floor：建物の中の場所・テナントなど。address：住所だけ（無ければ書かない）
    events: [
      {
        id: "wingbay",
        title: "SNOW <wbr>MIKU <wbr>2027\nメイン<wbr>イベント",
        shortTitle: "ウイングベイ",
        letter: "A",
        place: "ウイングベイ小樽",
        floor: "5番街2F・3番街2F 他",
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
        id: "official-live",
        title: "SNOW <wbr>MIKU <wbr>LIVE! <wbr>2027",
        shortTitle: "雪ミクライブ",
        letter: "B",
        place: "Zepp Sapporo",
        address: "北海道札幌市中央区南9条西4丁目",
        station: "地下鉄南北線「中島公園駅」／市電「山鼻9条駅」",
        price: ["1Fスタンディング 9,000円", "2F着席指定席 9,500円", "U-18席（着席指定席） 3,900円", "※入場時別途ドリンク代600円必要"],
        theme: "violet",
        days: ["2027-02-05", "2027-02-06", "2027-02-07"],
        official: true,
        tentative: "end",
        note: "公演時間は約2時間の予定。<br>ドリンク代はZepp側の収益となるシステム。現金・交通系ICが使用可能。",
        links: [{ label: "公式ページ", url: "https://snowmiku.com/2027/event-live.html" }, { label: "ドリンク代の公式ポスト", url: "https://x.com/zeppsapporo/status/2055893701357146217" }],
        // sessions: 上の共通項目を引き継ぐ公演ごとの項目（id・sub・時間。上と同じ項目を書けばその公演だけ上書き）
        sessions: [
          { id: "official-live-day", sub: "昼公演", open: "12:00", start: "13:00", end: "15:00" },
          { id: "official-live-night", sub: "夜公演", open: "16:00", start: "17:00", end: "19:00" },
        ],
      },
      {
        id: "digital-stars",
        title: "Digital Stars",
        shortTitle: "デジスタ",
        letter: "C",
        place: "SYNC north",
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
        shortTitle: "チ・カ・ホ",
        letter: "D",
        place: "チ・カ・ホ（札幌駅前通地下歩行空間）",
        floor: "北3条交差点広場・憩いの空間 北1東",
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
        shortTitle: "HMV",
        letter: "F",
        place: "札幌ステラプレイス 4F（イースト）",
        floor: "札幌駅直結",
        station: "JR「札幌駅」／地下鉄「さっぽろ駅」",
        price: "無料",
        theme: "rose",
        from: "2027-02-04",
        to: "2027-02-28",
        // 店舗の営業時間（2026-12-10に公式ページで確認）
        start: "10:00",
        end: "20:00",
        range: true,
        official: true,
        note: "時間は店舗の営業時間。<br>東京：HMV&BOOKS SHIBUYA　2月12日（金）～2月28日（日）<br>兵庫：HMV 阪急西宮ガーデンズ　2月12日（金）～2月28日（日）",
        links: [{ label: "HMVの告知", url: "https://www.hmv.co.jp/news/article/261116125/" }],
      },
      {
        id: "skytown",
        title: "雪ミク<wbr>スカイ<wbr>タウン",
        shortTitle: "スカイタウン",
        letter: "G",
        place: "新千歳空港",
        floor: "国内線ターミナルビル4F（オアシス・パーク内）",
        station: "JR「新千歳空港駅」",
        theme: "sky",
        start: "09:00",
        end: "19:00",
        range: true,
        official: true,
        // 常設なので、表示する日すべてに出し、日付の並びではなく会期の欄に出す
        period: "年中無休",
      },
      {
        id: "ginkasai",
        title: "初音<wbr>銀華祭 <wbr>2027",
        shortTitle: "銀華祭",
        letter: "H",
        place: "北海道大学 クラーク会館講堂",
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
        id: "chronicle",
        // 語の間は \u00A0（改行しない空白）でつなぎ、改行は「2027」と「「」の間（<wbr>）だけにする
        title: "SNOW\u00A0MIKU\u00A0Chronicle\u00A02027<wbr>「TO\u00A0THE\u00A0STARRY\u00A0SNOWY\u00A0TOWN」",
        shortTitle: "スノクロ",
        letter: "J",
        place: "苫小牧市文化交流センター アイビー・プラザ",
        address: "北海道苫小牧市本町1丁目6番1号",
        station: "JR北海道「苫小牧駅」",
        price: "入場無料(事前申込み制)",
        theme: "navy",
        preview: true,
        days: ["2027-02-08"],
        official: false,
        tentative: "end",
        note: "<strong>ファン主催の非公式イベントです。</strong><br>公演時間は約1時間30分の予定です。<br>SNOW MIKU Chronicle 製作委員会様からの掲載許可を頂いています。<br>一部のチケットが完売しています。詳細はSNOW MIKU Chronicle 公式サイトをご確認ください。",
        links: [{ label: "SNOW MIKU Chronicle 公式サイト", url: "https://snowmiku-chronicle.com/2027" }, { label: "SNOW MIKU ChronicleのXアカウント", url: "https://x.com/snowchroniclePR" }],
        // sessions: 上の共通項目を引き継ぐ公演ごとの項目（id・sub・時間。上と同じ項目を書けばその公演だけ上書き）
        sessions: [
          { id: "chronicle-day", sub: "昼公演", open: "12:00", start: "12:30", end: "14:00" },
          { id: "chronicle-night", sub: "夜公演", open: "15:30", start: "16:00", end: "17:30" },
        ],
      },
      {
        title: "雪ミク<wbr>電車",
        shortTitle: "雪ミク電車",
        letter: "E",
        place: "札幌市電",
        floor: "全線",
        station: "市電各停留場",
        price: "1乗車 230円",
        theme: "indigo",
        official: true,
        // 会期は train.period から作る
        live: true,
        links: [
          { label: "公式ページ", url: "https://snowmiku.com/2027/event-train.html" },
          { label: "札幌市交通事業振興公社", url: "https://www.stsp.or.jp/event/yukimiku2027/" },
          { label: "運行ダイヤ（公式）", url: "https://www.stsp.or.jp/business/streetcar/time/#yukimiku" },
        ],
        sessions: [
          { id: "train-weekday", sub: "平日・内回り", dayType: "weekday", start: "06:23", end: "21:20" },
          { id: "train-holiday", sub: "土日祝・外回り", dayType: "holiday", start: "07:21", end: "21:21" },
        ],
      },
    ],
  },

  // ---------- 雪ミク電車（2027年公式運行ダイヤ・路線図ピン） ----------
  train: {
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
    period: { start: "2026-11-21", end: "2027-03-21" },
    // 土日祝ダイヤ扱いの日（祝日＋年末年始は推定）
    holidays: [
      "2026-11-23", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03",
      "2027-01-11", "2027-02-11", "2027-02-23", "2027-03-21",
    ],
    // 2027年公式ダイヤ（平日・内回り循環）。各便は内回り順24駅（0:西4丁目,…,11:中央図書館前,…,22:すすきの,23:狸小路）
    weekday: {
      direction: "inner",
      trips: [
        [null, null, null, null, null, null, null, null, null, null, null, "06:23", "06:25", "06:27", "06:29", "06:31", "06:33", "06:35", "06:37", "06:39", "06:41", "06:44", "06:46", "06:49"],
        ["06:54", "06:58", "07:00", "07:03", "07:06", "07:08", "07:10", "07:12", "07:14", "07:16", "07:19", "07:21", "07:23", "07:25", "07:27", "07:29", "07:31", "07:33", "07:35", "07:37", "07:39", "07:41", "07:45", "07:48"],
        ["07:53", "07:57", "07:59", "08:02", "08:05", "08:07", "08:09", "08:11", "08:13", "08:15", "08:17", "08:19", "08:21", "08:23", "08:25", "08:27", "08:29", "08:31", "08:33", "08:35", "08:37", "08:40", "08:45", "08:48"],
        ["08:53", "08:58", "09:00", "09:03", "09:06", "09:08", "09:10", "09:12", "09:14", "09:16", "09:19", "09:22", "09:24", "09:26", "09:28", "09:30", "09:32", "09:34", "09:36", "09:38", "09:40", "09:42", "09:47", "09:50"],
        ["09:55", "09:59", "10:01", "10:04", "10:07", "10:09", "10:11", "10:13", "10:15", "10:17", "10:20", "10:22", "10:24", "10:26", "10:28", "10:30", "10:32", "10:34", "10:36", "10:38", "10:40", "10:42", "10:47", "10:50"],
        ["10:55", "10:59", "11:01", "11:04", "11:07", "11:09", "11:11", "11:13", "11:15", "11:17", "11:20", "11:22", "11:24", "11:26", "11:28", "11:30", "11:32", "11:34", "11:36", "11:38", "11:40", "11:42", "11:47", "11:50"],
        ["11:55", "11:59", "12:01", "12:04", "12:07", "12:09", "12:11", "12:13", "12:15", "12:17", "12:20", "12:22", "12:24", "12:26", "12:28", "12:30", "12:32", "12:34", "12:36", "12:38", "12:40", "12:42", "12:47", "12:50"],
        ["12:55", "12:59", "13:01", "13:04", "13:07", "13:09", "13:11", "13:13", "13:15", "13:17", "13:20", "13:22", "13:24", "13:26", "13:28", "13:30", "13:32", "13:34", "13:36", "13:38", "13:40", "13:42", "13:47", "13:50"],
        ["13:55", "13:59", "14:01", "14:04", "14:07", "14:09", "14:11", "14:13", "14:15", "14:17", "14:20", "14:22", "14:24", "14:26", "14:28", "14:30", "14:32", "14:34", "14:36", "14:38", "14:40", "14:42", "14:47", "14:50"],
        ["14:55", "14:59", "15:01", "15:04", "15:07", "15:09", "15:11", "15:13", "15:15", "15:17", "15:20", "15:22", "15:24", "15:26", "15:28", "15:30", "15:32", "15:34", "15:36", "15:38", "15:40", "15:42", "15:47", "15:50"],
        ["15:55", "15:59", "16:01", "16:04", "16:07", "16:09", "16:11", "16:13", "16:15", "16:17", "16:20", "16:22", "16:24", "16:26", "16:28", "16:30", "16:32", "16:34", "16:36", "16:38", "16:40", "16:42", "16:47", "16:50"],
        ["16:55", "16:59", "17:01", "17:04", "17:07", "17:09", "17:11", "17:13", "17:15", "17:17", "17:20", "17:22", "17:24", "17:26", "17:28", "17:30", "17:32", "17:34", "17:36", "17:38", "17:40", "17:42", "17:46", "17:49"],
        ["17:54", "17:58", "18:00", "18:03", "18:06", "18:08", "18:10", "18:12", "18:14", "18:16", "18:19", "18:21", "18:23", "18:25", "18:27", "18:29", "18:31", "18:33", "18:35", "18:37", "18:39", "18:41", "18:46", "18:49"],
        ["18:54", "18:58", "19:00", "19:03", "19:06", "19:08", "19:10", "19:12", "19:14", "19:16", "19:18", "19:20", "19:22", "19:24", "19:26", "19:28", "19:30", "19:32", "19:34", "19:36", "19:38", "19:40", "19:45", "19:48"],
        ["19:53", "19:58", "20:00", "20:03", "20:06", "20:08", "20:10", "20:12", "20:14", "20:16", "20:19", "20:21", "20:23", "20:25", "20:27", "20:29", "20:31", "20:33", "20:35", "20:37", "20:39", "20:41", "20:46", "20:49"],
        ["20:54", "20:58", "21:00", "21:03", "21:06", "21:08", "21:10", "21:12", "21:14", "21:16", "21:18", "21:20", null, null, null, null, null, null, null, null, null, null, null, null],
      ],
    },
    // 2027年公式ダイヤ（土日祝・外回り循環）。各便は外回り順24駅（0:西4丁目,1:狸小路,2:すすきの,…,13:中央図書館前,…,23:西8丁目）
    holiday: {
      direction: "outer",
      trips: [
        [null, null, null, null, null, null, null, null, null, null, null, null, null, "07:21", "07:23", "07:25", "07:27", "07:29", "07:31", "07:33", "07:35", "07:38", "07:41", "07:44"],
        ["07:50", "07:53", "07:58", "08:00", "08:02", "08:04", "08:06", "08:08", "08:10", "08:12", "08:13", "08:15", "08:17", "08:20", "08:23", "08:25", "08:27", "08:29", "08:31", "08:33", "08:35", "08:38", "08:41", "08:44"],
        ["08:50", "08:53", "08:58", "09:00", "09:02", "09:04", "09:06", "09:08", "09:10", "09:12", "09:13", "09:15", "09:17", "09:20", "09:23", "09:25", "09:27", "09:29", "09:31", "09:33", "09:35", "09:38", "09:41", "09:44"],
        ["09:50", "09:53", "09:58", "10:00", "10:02", "10:04", "10:06", "10:08", "10:10", "10:12", "10:13", "10:15", "10:17", "10:20", "10:23", "10:25", "10:27", "10:29", "10:31", "10:33", "10:35", "10:38", "10:41", "10:44"],
        ["10:50", "10:53", "10:58", "11:00", "11:02", "11:04", "11:06", "11:08", "11:10", "11:12", "11:13", "11:15", "11:17", "11:20", "11:23", "11:25", "11:27", "11:29", "11:31", "11:33", "11:35", "11:38", "11:41", "11:44"],
        ["11:50", "11:53", "11:58", "12:00", "12:02", "12:04", "12:06", "12:08", "12:10", "12:12", "12:13", "12:15", "12:17", "12:20", "12:23", "12:25", "12:27", "12:29", "12:31", "12:33", "12:35", "12:38", "12:41", "12:44"],
        ["12:50", "12:53", "12:58", "13:00", "13:02", "13:04", "13:06", "13:08", "13:10", "13:12", "13:13", "13:15", "13:17", "13:20", "13:23", "13:25", "13:27", "13:29", "13:31", "13:33", "13:35", "13:38", "13:41", "13:44"],
        ["13:50", "13:53", "13:58", "14:00", "14:02", "14:04", "14:06", "14:08", "14:10", "14:12", "14:13", "14:15", "14:17", "14:20", "14:23", "14:25", "14:27", "14:29", "14:31", "14:33", "14:35", "14:38", "14:41", "14:44"],
        ["14:50", "14:53", "14:58", "15:00", "15:02", "15:04", "15:06", "15:08", "15:10", "15:12", "15:13", "15:15", "15:17", "15:20", "15:23", "15:25", "15:27", "15:29", "15:31", "15:33", "15:35", "15:38", "15:41", "15:44"],
        ["15:50", "15:53", "15:58", "16:00", "16:02", "16:04", "16:06", "16:08", "16:10", "16:12", "16:13", "16:15", "16:17", "16:20", "16:23", "16:25", "16:27", "16:29", "16:31", "16:33", "16:35", "16:38", "16:41", "16:44"],
        ["16:50", "16:53", "16:58", "17:00", "17:03", "17:05", "17:07", "17:09", "17:11", "17:13", "17:14", "17:16", "17:18", "17:21", "17:24", "17:26", "17:28", "17:30", "17:32", "17:34", "17:36", "17:39", "17:42", "17:45"],
        ["17:50", "17:53", "17:58", "18:00", "18:03", "18:05", "18:07", "18:09", "18:11", "18:13", "18:14", "18:16", "18:18", "18:21", "18:24", "18:26", "18:28", "18:30", "18:32", "18:34", "18:36", "18:39", "18:42", "18:45"],
        ["18:51", "18:54", "18:59", "19:01", "19:03", "19:05", "19:07", "19:09", "19:11", "19:13", "19:14", "19:16", "19:18", "19:21", "19:24", "19:26", "19:28", "19:30", "19:32", "19:34", "19:36", "19:39", "19:42", "19:45"],
        ["19:51", "19:54", "19:59", "20:01", "20:03", "20:05", "20:07", "20:09", "20:11", "20:13", "20:14", "20:16", "20:18", "20:21", "20:24", "20:26", "20:28", "20:30", "20:32", "20:34", "20:36", "20:39", "20:42", "20:45"],
        ["20:51", "20:54", "20:59", "21:01", "21:03", "21:05", "21:07", "21:09", "21:11", "21:13", "21:14", "21:16", "21:18", "21:21", null, null, null, null, null, null, null, null, null, null],
      ],
    },
    lastStop: "中央図書館前",
    // 路線図（calendar/train-view.js）に立てる場所のピン。at は路線図の座標（assets/js/train.js の LAYOUT と同じ）、
    // label は2行、beside なら名前をピンの右横に（無ければ下に）置く。theme は theme.css の .theme-*（省略時は pink）
    pins: [
      { at: [405, 296], label: ["Zepp", "Sapporo"] }, // 南9条西4丁目＝山鼻9条〜中島公園の線上、中島公園駅のすぐ西
      { at: [350, 110], label: ["SYNC", "north"], theme: "orange" }, // 南2条西5丁目＝狸小路の停留場のすぐ左
      // 2026年の雪ミク雪像の場所（さっぽろ雪まつり 大通会場 11丁目）。27年の場所は公式の発表待ち
      { at: [163, 2], label: ["26年に雪ミク雪像があった場所", "（大通会場11丁目）"], theme: "teal", beside: true },
    ],
  },

  // ---------- マップ（周辺の地図・会場マップ） ----------
  map: {
    // floor があれば、そのフロアの会場マップの左上の「i」にも出す
    officialMap: [
      { floor: "wingbay", label: "ウイングベイ小樽の会場マップ（公式）", url: "https://snowmiku.com/2027/event-wingbay.html" },
      { floor: "chikaho", label: "チ・カ・ホの広場マップ", url: "https://www.sapporo-chikamichi.jp/guide/" },
    ],
    // 会場マップのタブの先頭に出す周辺の地図（OpenStreetMap）。bbox は開いたときの範囲 [西, 南, 東, 北]（札幌市部。小樽のピンは外にあり、動かすと見られる）。
    // pins は会場のピン（letter はカレンダーの会場記号。theme は省略すると calendar.events の同じ letter から自動補完する。at は [緯度, 経度]、labelY は文字だけ上下にずらす px）。
    osm: {
      label: "地図",
      bbox: [141.330, 43.032, 141.388, 43.074],
      pins: [
        { letter: "A", name: "ウイングベイ小樽", at: [43.18391, 141.02273] },
        { letter: "B", name: "Zepp Sapporo", at: [43.04935, 141.35316] },
        { letter: "C", name: "SYNC north", at: [43.057105, 141.350519] },
        { letter: "D", name: "チ・カ・ホ 北3条交差点広場（西）", at: [43.064278, 141.35084], labelY: -8 },
        { letter: "D", name: "チ・カ・ホ 憩いの空間（北1東）", at: [43.062695, 141.351727], labelY: 8 },
        { letter: "F", name: "HMV 札幌ステラプレイス", at: [43.067868, 141.352143] },
        { letter: "G", name: "雪ミク スカイタウン", at: [42.787303, 141.680853] },
        { letter: "H", name: "北海道大学 クラーク会館", at: [43.06962, 141.34344], labelY: -10 },
        { letter: "J", name: "苫小牧市文化交流センター アイビー・プラザ", at: [42.6303489, 141.5946636] },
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
      // 公式物販（グッズは goods.items に floor: "official" で入れる）。lead はグッズのページのカードの説明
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
  },

  // ---------- グッズ・出展ブース ----------
  goods: {
    priceNote: "価格は税込。",
    sources: [
      { label: "SNOW MIKU 2027公式サイト", url: "https://snowmiku.com/2027/info-venue.html" },
    ],
    // グッズの情報元（お品書き・告知）。企業のお品書きが出たら maker を足す
    notices: [
      { id: "official", kind: "official", label: "公式のグッズ一覧", url: "https://snowmiku.com/2027/goods.html" },
      { id: "hmv-news", kind: "maker", booth: "n1", label: "HMVの販売ページ（ねんどろいど）", url: "https://www.hmv.co.jp/news/article/261028138/#figure" },
      { id: "hmv-popup", kind: "maker", label: "HMVのポップアップショップ告知", url: "https://www.hmv.co.jp/news/article/261116125/", date: "2026-12-10" },
    ],
    // 会場の外のポップアップショップ。グッズは items に floor: "popup" で入れる。tabLabel は絞り込みボタン・節の見出し名
    popup: {
      tabLabel: "HMVポップアップ",
      title: "HMV POP UP SHOP",
      lines: [
        "入場無料。オフィシャルグッズも一部扱う予定",
        "購入特典：3,900円以上でミニチケット風カード1枚（1会計につき1枚、なくなり次第終了）",
        "AR企画：アプリ「COCOAR」で店舗ごとのフォトフレーム",
        "取り置き・取り寄せ不可",
      ],
      links: [{ label: "HMVの告知", url: "https://www.hmv.co.jp/news/article/261116125/" }],
    },
    // ライブ物販。グッズは items に floor: "live" で入れ、places に売る場所を入れる
    live: {
      title: "SNOW MIKU LIVE! 2027",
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
    // 売り場の名前（品名の前のタグ）。書いた順がタグとカードの中の品の並び順（catalog.js の TAG_ORDER）
    places: { hmvonly: "HMVPOP限定", wingbay: "小樽", chikaho: "チカホ", hmv: "HMV", skytown: "空港", live: "ライブ会場" },
    // 売り場タグに付けるテーマ色（theme.css の .theme-*。指定しない売り場は既定の薄紫）
    placeThemes: { hmvonly: "rose", hmv: "rose", skytown: "sky" },
    // 会場で売る売り場（places のキー）。ここにある売り場の品は販売として出し、ほかの売り場だけの品はブースの展示・体験として出す
    onSite: ["wingbay", "chikaho"],
    // 「売り場の記載がないグッズ」のカードの説明
    looseLead: "公式のグッズ一覧ではウイングベイで扱うとあるものの、売り場が書かれていません。",
    // 出展ブース一覧（未発表。ねんどろいど引換所だけ先行掲載）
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
    // グッズ一覧（1品1行）
    items: [
      // ねんどろいど引換所：HMVの販売ページ。エンタGOで事前先着販売し、会場の特設引換所で渡す
      { id: "nendoroid-miku", booth: "n1", maker: "株式会社グッドスマイルカンパニー", name: "ねんどろいど 初音ミク Snow Metamorph Ver.", price: 8300, note: "予約", places: ["wingbay"], url: "https://enta-go.com/shop/event/SM2027" },
      // ライブ物販：公式のグッズ一覧（2026-11-19公開。事前通販：11/20〜12/21、価格は税込）
      { id: "live-penlight", maker: "公式", name: "ペンライト", price: 4000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-penlight.html" },
      { id: "live-happi", maker: "公式", name: "ハッピ", price: 7000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-happi.html" },
      { id: "live-ringlight", maker: "公式", name: "リングライト", price: 1500, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-ringlight.html" },
      { id: "live-towel", maker: "公式", name: "マフラータオル", price: 2300, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-towel.html" },
      { id: "live-tshirt", maker: "公式", name: "Tシャツ（M・L・XL・XXL）", price: 4000, note: "予約", places: [], floor: "live", url: "https://snowmiku.com/2027/goods-detail_live-t-shirt.html" },
      // 公式物販：アルバム（KARENT。1/27発売）
      { id: "karent-cd", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（限定盤）", price: 2800, places: ["wingbay", "hmv", "skytown"], floor: "official", url: "https://snowmiku.com/2027/goods-detail_karent-cd.html" },
      { id: "karent-cd-limited", maker: "クリプトン・フューチャー・メディア株式会社", name: "Metamorphonic! feat. 初音ミク（2層アクリルボード付限定盤）", price: 5550, places: ["wingbay", "hmv", "skytown"], floor: "official", url: "https://snowmiku.com/2027/goods-detail_karent-cd-limited.html" },
      // HMVのポップアップショップのオリジナルグッズ
      { id: "hmv-shikishi", maker: "HMV", name: "クリア色紙（ランダム全11種）", price: 800, places: ["hmvonly"], floor: "popup", src: ["hmv-popup"] },
      { id: "hmv-carabiner", maker: "HMV", name: "アクリルカラビナ（全6種）", price: 1500, unit: "各", places: ["hmvonly"], floor: "popup", src: ["hmv-popup"] },
      { id: "hmv-strap", maker: "HMV", name: "チャーム付きストラップ", price: 1200, places: ["hmvonly"], floor: "popup", src: ["hmv-popup"] },
    ],
  },
};

// 公開前の確認用：URLに ?preview が無ければ、preview: true の予定と、その予定だけの日（days）・同じ letter の地図ピン・免責の行を外す。
// マップの iframe へは config.js の pass で ?preview を渡す
(() => {
  if (new URLSearchParams(location.search).has("preview")) return;
  const Y = window.TT_YEAR;
  const all = Y.calendar.events;
  const pre = all.filter((e) => e.preview);
  if (!pre.length) return;
  const rest = all.filter((e) => !e.preview);
  const letters = new Set(pre.map((e) => e.letter).filter((l) => !rest.some((e) => e.letter === l)));
  const used = new Set(rest.flatMap((e) => e.days ?? []));
  const only = new Set(pre.flatMap((e) => e.days ?? []).filter((d) => !used.has(d)));
  Y.calendar.events = rest;
  Y.calendar.days = Y.calendar.days.filter((d) => !only.has(d));
  Y.map.osm.pins = Y.map.osm.pins.filter((p) => !letters.has(p.letter));
  Y.event.disclaimer = Y.event.disclaimer.replace("<br>・SNOW MIKU Chronicle 2027<wbr>「TO THE STARRY SNOWY TOWN」", "");
})();
