// 雪ミク電車の年に関係ないデータ（停留場・路線図の座標）と共通の位置計算。window.TT_TRAIN。
// 運行期間・時刻表・路線図のピンは年固有の assets/2027/data.js（window.TT_YEAR.train）から取り込む。
// カレンダーの在線予測は train-view.js、周辺の地図の現在位置ピンは map/map.js が受け持つ

window.TT_TRAIN = {
  // 外回りの停留場順（romaは駅名標用のローマ字）
  stations: [
    { name: "西4丁目", roma: "Nishi yon chome" },
    { name: "狸小路", roma: "Tanuki koji" },
    { name: "すすきの", roma: "Susukino" },
    { name: "資生館小学校前", roma: "Shiseikan shogakko mae" },
    { name: "東本願寺前", roma: "Higashi honganji mae" },
    { name: "山鼻9条", roma: "Yamahana ku jo" },
    { name: "中島公園通", roma: "Nakajima koen dori" },
    { name: "行啓通", roma: "Gyokei dori" },
    { name: "静修学園前", roma: "Seishugakuen mae" },
    { name: "山鼻19条", roma: "Yamahana juku jo" },
    { name: "幌南小学校前", roma: "Konan shogakko mae" },
    { name: "東屯田通", roma: "Higashi tonden dori" },
    { name: "石山通", roma: "Ishiyama dori" },
    { name: "中央図書館前", roma: "Chuo toshokan mae" },
    { name: "電車事業所前", roma: "Densha jigyosho mae" },
    { name: "ロープウェイ入口", roma: "Ropeway iriguchi" },
    { name: "西線16条", roma: "Nishisen juroku jo" },
    { name: "西線14条", roma: "Nishisen juyo jo" },
    { name: "西線11条", roma: "Nishisen juichi jo" },
    { name: "西線9条旭山公園通", roma: "Nishisen ku jo Asahiyama koen dori" },
    { name: "西線6条", roma: "Nishisen roku jo" },
    { name: "西15丁目", roma: "Nishi jugo chome" },
    { name: "中央区役所前", roma: "Chuo kuyakusho mae" },
    { name: "西8丁目", roma: "Nishi hatchome" },
  ],
  // 停留場の座標と名前ラベルの位置（外回りの順＝stations と同じ並び）と、線路の折れ点（その停留場の直後に入る角）。
  // PC・スマホ共通の1配置。スマホで縮小しても読める横幅に収めている
  // 位置関係は実際の地図に合わせている。中央の列と西線は等間隔で、同じ通りの停留場を同じ高さにそろえる
  // （西線9条–山鼻9条 … 電車事業所前–幌南小学校前。西線6条だけは実際に合わせて少し北）。西4丁目・すすきの・資生館小学校前は角、西15丁目は北西角
  LAYOUT: {
    width: 500,
    height: 700,
    st: [
      [400, 60, "right"], [400, 118, "right"], [400, 175, "below"], [280, 175, "left"],
      [280, 245, "right"], [280, 302, "right"], [280, 359, "right"], [280, 416, "right"],
      [280, 473, "right"], [280, 530, "right"], [280, 587, "right"], [221, 640, "below"],
      [162, 640, "above"], [103, 640, "below"], [44, 587, "right"], [44, 530, "right"],
      [44, 473, "right"], [44, 416, "right"], [44, 359, "right"], [44, 302, "right"],
      [44, 200, "right"], [44, 60, "below"], [163, 60, "below"], [281, 60, "below"],
    ],
    // 西4丁目（0）・すすきの（2）・資生館小学校前（3）・西15丁目（21）は角そのものなので、角の点は持たない
    corners: { 10: [[280, 640]], 13: [[44, 640]] },
    // 目安の地下鉄（東西線は横、南北線・東豊線は縦）。
    // links: 乗り換えの点線。[市電停留場の番号, 地下鉄側の x, y] または [x1, y1, x2, y2]
    subway: {
      tozai: { y: 22, x1: 6, x2: 494, st: [["西18丁目", 20], ["西11丁目", 163]] },
      nanboku: { x: 432, y1: 4, y2: 530, st: [["すすきの", 175], ["中島公園", 302], ["幌平橋", 444]] },
      // 東豊線は下端（y2）で右（東）へ折れる
      toho: { x: 470, y1: 4, y2: 270, st: [["豊水すすきの", 197]] },
      // 公式路線図と同じ乗り換えの点線
      links: [[21, 20, 22], [22, 163, 22], [0, 432, 22], [1, 432, 22], [1, 432, 175], [2, 432, 175], [432, 175, 470, 197], [5, 432, 302], [8, 432, 444]],
    },
  },
  // 停留場の緯度・経度（外回りの順＝stations と同じ並び。OpenStreetMap の停留場の上下線の平均）と、線路の折れ点（その停留場の直後に入る角）。
  // 会場マップの地図（map/map.js）が、現在位置を地図に置くのに使う。折れ点は見積もり
  GEO: {
    st: [
      [43.05882, 141.35217], [43.0573, 141.35291], [43.05559, 141.35279], [43.05508, 141.34908],
      [43.05147, 141.34949], [43.04864, 141.34978], [43.04561, 141.35017], [43.04133, 141.35074],
      [43.03797, 141.35118], [43.03461, 141.35162], [43.03229, 141.35193], [43.03102, 141.34832],
      [43.03078, 141.34486], [43.03055, 141.34152], [43.03063, 141.33772], [43.03363, 141.33734],
      [43.03696, 141.33691], [43.04032, 141.33648], [43.04465, 141.33593], [43.04795, 141.3355],
      [43.05131, 141.33508], [43.05633, 141.33523], [43.05748, 141.34141], [43.05814, 141.34623],
    ],
    corners: { 10: [[43.0306, 141.3519]], 13: [[43.0306, 141.337]] },
  },
  // 地下鉄乗継指定駅の最寄り（SC番号）
  TRANSFER: ["01", "04", "17", "20", "23", "24"],
};

// 共通の運行計算（カレンダー train-view.js・周辺の地図 map/map.js で共用。data.js と util.js の後に読み込む）
(() => {
  const T = window.TT_TRAIN;
  if (window.TT_YEAR?.train) Object.assign(T, window.TT_YEAR.train);
  const N = T.stations.length; // pos N は一周して戻った西4丁目
  const kpsCache = {};

  T.dayType = (dateId) => {
    if (dateId < T.period.start || dateId > T.period.end) return null;
    const w = window.TT_UTIL.weekday(dateId);
    return w === 0 || w === 6 || T.holidays.includes(dateId) ? "holiday" : "weekday";
  };

  // 1日分の走行キーポイント { t: 分, pos: 停留場位置 }
  T.keypoints = (type) =>
    (kpsCache[type] ??= (() => {
      const { toMin } = window.TT_UTIL;
      const { direction, trips } = T[type];
      const isInner = direction === "inner";
      const kps = [];
      const push = (pos, t) => kps.push({ pos, t });
      trips.forEach((trip) => {
        trip.forEach((hhmm, r) => {
          if (!hhmm) return;
          const t = toMin(hhmm);
          if (r === 0) {
            // 西4丁目で前便を完結させ、同刻で次便を始める（内回りは0→N、外回りはN→0で折り返し）
            if (kps.length) push(isInner ? 0 : N, t);
            push(isInner ? N : 0, t);
          } else {
            push(isInner ? N - r : r, t);
          }
        });
      });
      return kps;
    })());

  T.locate = (kps, t) => {
    if (t < kps[0].t) return { state: "before" };
    if (t >= kps[kps.length - 1].t) return { state: "after" };
    for (let i = 0; i < kps.length - 1; i++) {
      const a = kps[i];
      const b = kps[i + 1];
      if (a.t <= t && t < b.t) {
        if (a.pos === b.pos) return { state: "stop", pos: a.pos, at: a, until: b };
        const frac = (t - a.t) / (b.t - a.t);
        return { state: "run", pos: a.pos + (b.pos - a.pos) * frac, from: a, to: b, frac };
      }
    }
    return { state: "after" };
  };

  // ?at=2027-02-06T08:10 で日時を指定して表示（共有・確認用）
  T.parseAt = (search = location.search) => {
    const m = new URLSearchParams(search).get("at")?.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/);
    return m ? { dateId: m[1], min: window.TT_UTIL.toMin(m[2]) } : null;
  };
})();
