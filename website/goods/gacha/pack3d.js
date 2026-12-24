// グッズガチャのパックの3Dモデル（three.js r160 の使う部品だけにした three.js。tools/build-three.mjs で作る）。gacha.js が使う。
// three.js の機能を増やすときは、tools/build-three.mjs に足して作り直す（無い部品は undefined になる）。
//   shelf([{ id, kind, name, sub }]) … フックに、種類ごとにパックを何枚か掛けて並べ（入口）、選んだフックの id を返す。
//     選んだパックはフックから抜けてそのまま切る場面へ移り、フックとほかのパックは消える。壁は描かない（後ろが透ける）
//   single(kind, name, sub) … 棚を出さずに、そのパックを切る場面に置く（もう1回・共有 URL）
//   cut({ color, n, high, deck, onDrawStart, onDraw, onDrawEnd, onCut, onFly }) … 指・マウスで線を引いて切らせ、袋が線の両側へ飛んで、中のカードの束が残るまで待つ。
//     線を引き始めたとき onDrawStart、引いているあいだ onDraw（速さ px/ms）、離したとき onDrawEnd、切れたとき onCut を呼ぶ（切る音のため）
//     パックは、中の束が deck()（{ rect：束の一番上のカードの画面の位置 }）に
//     重なる位置に置く。袋の本体が飛ぶ直前に onFly を呼び、そのときの deck() の位置へ束を動かす。そこから先は gacha.js が同じ位置に置いたカード（HTML）を使う
//   stop() … 片付ける（待っている shelf・cut は null で終わる）
//   cardBack() … カードの裏の絵（canvas。gacha.js の HTML のカードの裏にも使う）
// パックは枕形（MESH。表と裏のふくらんだ面を左右の縁で閉じ、上下はギザギザの圧着）。上の圧着は広げて吊り下げ部（ヘッダー）にし、吊り穴を開ける。切り口は引いた線そのもので、
// 本体と封は同じ形をシェーダーで線の両側に切り分けて描く（cutTex：線の片側を塗った絵）。
(() => {
  // index.html の preload と同じ URL にする
  const loadThree = () =>
    new Promise((ok, ng) => {
      if (window.THREE) return ok();
      const s = document.createElement("script");
      s.src = "three.js";
      s.onload = ok;
      s.onerror = () => { s.remove(); ng(new Error(s.src)); };
      document.head.append(s);
    });

  // パックの色（入口の .pack--* と同じ）
  const THEMES = {
    1: ["#1a6f9a", "#2E9CAA", "#8edbe6"],
    10: ["#4F458F", "#9185DE", "#DD67E2"],
    budget: [["#736B32", 0], ["#D9CA5E", 0.2], ["#FFFFFF", 0.3], ["#D9CA5E", 0.5], ["#736B32", 0.9]], // 公式サイトの金の仕切りと同じ色と位置（theme.css の --gold-gradient）
  };
  // 白い文字の縁取りと、輪の色（それぞれの地の一番暗い色か、それより少し暗い色。予算は公式の暗い金）
  const OUTLINE = { 1: "#135a7d", 10: "#3b3275", budget: "#736B32" };
  // パックの形。tools/mesh-editor.html の「JSONをコピー」と同じ書き方（v：頂点、f：面）で、そのまま貼り付けて編集に戻せる。
  // 幅3で、y は下から -2.7〜-2.3 が圧着、-2.3〜2 がふくらんだ胴体（表と裏）、2〜3.1 が上のタブ（圧着の続き）。区切りを変えたら下の定数も直す
  const MESH = {
    v: [
      [-1.5,2,0], [-1.4,2,0], [-1.3,2,0], [-1.2,2,0], [-1.1,2,0], [-1,2,0], [-0.9,2,0], [-0.8,2,0], [-0.7,2,0], [-0.6,2,0], [-0.5,2,0], [-0.4,2,0], [-0.3,2,0],
      [-0.2,2,0], [-0.1,2,0], [0,2,0], [0.1,2,0], [0.2,2,0], [0.3,2,0], [0.4,2,0], [0.5,2,0], [0.6,2,0], [0.7,2,0], [0.8,2,0], [0.9,2,0], [1,2,0], [1.1,2,0], [1.2,2,0],
      [1.3,2,0], [1.4,2,0], [1.5,2,0], [-1.4,3.1,-0.05], [-1.5,3.1,0.05], [-1.3,3.1,0.05], [-1.2,3.1,-0.05], [-1.1,3.1,0.05], [-1,3.1,-0.05], [-0.9,3.1,0.05],
      [-0.8,3.1,-0.05], [-0.7,3.1,0.05], [-0.6,3.1,-0.05], [-0.5,3.1,0.05], [-0.4,3.1,-0.05], [-0.3,3.1,0.05], [-0.2,3.1,-0.05], [-0.1,3.1,0.05], [0,3.1,-0.05],
      [0.1,3.1,0.05], [0.2,3.1,-0.05], [0.3,3.1,0.05], [0.4,3.1,-0.05], [0.5,3.1,0.05], [0.6,3.1,-0.05], [0.7,3.1,0.05], [0.8,3.1,-0.05], [0.9,3.1,0.05], [1,3.1,-0.05],
      [1.1,3.1,0.05], [1.2,3.1,-0.05], [1.3,3.1,0.05], [1.4,3.1,-0.05], [1.5,3.1,0.05], [1.5,2,0], [-1.5,2,0], [1.5,1.5,0], [1.3,1.5,-0.2], [-1.3,1.5,-0.2], [-1.5,1.5,0],
      [1.3,1.5,0.2], [-1.3,1.5,0.2], [1.5,-2.3,0], [1.4,-2.3,0], [1.3,-2.3,0], [1.2,-2.3,0], [1.1,-2.3,0], [1,-2.3,0], [0.9,-2.3,0], [0.8,-2.3,0], [0.7,-2.3,0],
      [0.6,-2.3,0], [0.5,-2.3,0], [0.4,-2.3,0], [0.3,-2.3,0], [0.2,-2.3,0], [0.1,-2.3,0], [0,-2.3,0], [-0.1,-2.3,0], [-0.2,-2.3,0], [-0.3,-2.3,0], [-0.4,-2.3,0],
      [-0.5,-2.3,0], [-0.6,-2.3,0], [-0.7,-2.3,0], [-0.8,-2.3,0], [-0.9,-2.3,0], [-1,-2.3,0], [-1.1,-2.3,0], [-1.2,-2.3,0], [-1.3,-2.3,0], [-1.4,-2.3,0], [-1.5,-2.3,0],
      [-1.5,-2.3,0], [1.5,-2.3,0], [1.4,-2.7,-0.05], [1.5,-2.7,0.05], [1.3,-2.7,0.05], [1.2,-2.7,-0.05], [1.1,-2.7,0.05], [1,-2.7,-0.05], [0.9,-2.7,0.05],
      [0.8,-2.7,-0.05], [0.7,-2.7,0.05], [0.6,-2.7,-0.05], [0.5,-2.7,0.05], [0.4,-2.7,-0.05], [0.3,-2.7,0.05], [0.2,-2.7,-0.05], [0.1,-2.7,0.05], [0,-2.7,-0.05],
      [-0.1,-2.7,0.05], [-0.2,-2.7,-0.05], [-0.3,-2.7,0.05], [-0.4,-2.7,-0.05], [-0.5,-2.7,0.05], [-0.6,-2.7,-0.05], [-0.7,-2.7,0.05], [-0.8,-2.7,-0.05],
      [-0.9,-2.7,0.05], [-1,-2.7,-0.05], [-1.1,-2.7,0.05], [-1.2,-2.7,-0.05], [-1.3,-2.7,0.05], [-1.4,-2.7,-0.05], [-1.5,-2.7,0.05], [-1.5,-1.8,0], [-1.3,-1.8,-0.2],
      [1.3,-1.8,-0.2], [1.5,-1.8,0], [-1.3,-1.8,0.2], [1.3,-1.8,0.2],
    ],
    f: [
      [0,1,31,32], [1,2,33,31], [2,3,34,33], [3,4,35,34], [4,5,36,35], [5,6,37,36], [6,7,38,37], [7,8,39,38], [8,9,40,39], [9,10,41,40], [10,11,42,41], [11,12,43,42],
      [12,13,44,43], [13,14,45,44], [14,15,46,45], [15,16,47,46], [16,17,48,47], [17,18,49,48], [18,19,50,49], [19,20,51,50], [20,21,52,51], [21,22,53,52], [22,23,54,53],
      [23,24,55,54], [24,25,56,55], [25,26,57,56], [26,27,58,57], [27,28,59,58], [28,29,60,59], [29,30,61,60], [65,62,64], [65,66,62], [62,66,63], [63,66,67], [62,68,64],
      [63,68,62], [69,68,63], [69,63,67], [63,1,0], [63,2,1], [63,3,2], [63,4,3], [63,5,4], [63,6,5], [63,7,6], [63,8,7], [63,9,8], [63,10,9], [63,11,10], [63,12,11],
      [63,13,12], [63,14,13], [63,15,14], [63,62,15], [62,16,15], [62,17,16], [62,18,17], [62,19,18], [62,20,19], [62,21,20], [62,22,21], [62,23,22], [62,24,23],
      [62,25,24], [62,26,25], [62,27,26], [62,28,27], [62,29,28], [62,30,29], [70,71,103,104], [71,72,105,103], [72,73,106,105], [73,74,107,106], [74,75,108,107],
      [75,76,109,108], [76,77,110,109], [77,78,111,110], [78,79,112,111], [79,80,113,112], [80,81,114,113], [81,82,115,114], [82,83,116,115], [83,84,117,116],
      [84,85,118,117], [85,86,119,118], [86,87,120,119], [87,88,121,120], [88,89,122,121], [89,90,123,122], [90,91,124,123], [91,92,125,124], [92,93,126,125],
      [93,94,127,126], [94,95,128,127], [95,96,129,128], [96,97,130,129], [97,98,131,130], [98,99,132,131], [99,100,133,132], [135,101,134], [135,136,101], [101,136,102],
      [102,136,137], [101,138,134], [102,138,101], [139,138,102], [139,102,137], [102,71,70], [102,72,71], [102,73,72], [102,74,73], [102,75,74], [102,76,75],
      [102,77,76], [102,78,77], [102,79,78], [102,80,79], [102,81,80], [102,82,81], [102,83,82], [102,84,83], [102,85,84], [102,101,85], [101,86,85], [101,87,86],
      [101,88,87], [101,89,88], [101,90,89], [101,91,90], [101,92,91], [101,93,92], [101,94,93], [101,95,94], [101,96,95], [101,97,96], [101,98,97], [101,99,98],
      [101,100,99], [137,136,65,64], [136,135,66,65], [135,134,67,66], [134,138,69,67], [138,139,68,69], [139,137,64,68],
    ],
  };
  const MS = 1 / 3, MY = -2.7, MBODY = [-2.3, 2]; // 形の縮尺・下の端・胴体の範囲（この外は1枚の面で、表と裏の両方に使う）
  const W = 1, H = 5.1 * MS, T = 0.2 * MS; // パックの幅・高さ・ふくらみ
  const CRIMP = 0.4 / 5.1; // 上下の圧着の幅（高さに対する割合）
  const RIDGES = 15; // 圧着の凹凸（トタン屋根のような、縦に走る山）の数
  const TEETH = 20, TOOTH = 0.025; // 上下の縁のギザギザの山の数と深さ（シェーダーで縁を歯の形に切り抜く）
  const CUT_LEN = 0.25; // 切るのに要る、パックの上で線が広がる大きさ（パックの幅に対する割合）
  const GUIDE_V = 0.88; // 切る線の目安（中のカードの上端 0.80 と胴体の上の端 0.92 の間）
  const HEAD = 0.7 * MS; // 上の吊り下げ部（ヘッダー。上の圧着の続き）の高さ
  const HT = H + HEAD; // ヘッダーまで入れた高さ（パックの中心は袋の部分 H の真ん中のまま）
  const HOLE_Y = H / 2 + (HEAD - CRIMP * H) / 2; // 吊り穴（横長の穴と真ん中の丸）の中心。上のタブ（圧着の下端〜上の縁）の縦の真ん中
  const HOLE_W = 0.065, HOLE_R = 0.02, HOLE_C = 0.034; // 横長の穴の半分の長さ・太さの半分・真ん中の丸の半径
  const ROD_R = 0.014, ROD = 0.55; // フックの棒の半径と長さ
  const HANG = HOLE_Y + HOLE_C - ROD_R; // パックの中心から、フックの棒の中心（穴の上の縁に掛かる）まで
  const STACK = 3; // 1本のフックに掛けるパックの数

  const CW = 0.78, CH = CW * 1.4, CR = CW * 0.06; // カードの幅・高さ（5:7）・角の丸み（gacha.css の .card と同じ割合）
  const CARD_Y = -0.034; // パックの中のカードの中心の高さ（下の圧着にかからず、上は切る線の目安の少し下まで）

  // カードの裏（2D の canvas。3Dの束と HTML のカードで同じ絵にする）
  let backCanvas = null;
  const cardBack = () => {
    if (backCanvas) return backCanvas;
    const c = (backCanvas = document.createElement("canvas"));
    const w = (c.width = 500), h = (c.height = 700);
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#2a2160"); g.addColorStop(0.45, "#4F458F"); g.addColorStop(0.8, "#9185DE"); g.addColorStop(1, "#DD67E2");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    // 中央のにじみと、斜めの細い光
    const rg = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.6);
    rg.addColorStop(0, "rgb(255 255 255 / .35)"); rg.addColorStop(1, "rgb(255 255 255 / 0)");
    x.fillStyle = rg;
    x.fillRect(0, 0, w, h);
    x.save();
    x.rotate(-0.5);
    x.fillStyle = "rgb(255 255 255 / .06)";
    for (let i = -h; i < w + h; i += 26) x.fillRect(i, -h, 9, h * 3);
    x.restore();
    // 枠（角の丸い二重線）
    const rr = (inset, r) => { x.beginPath(); x.roundRect(inset, inset, w - inset * 2, h - inset * 2, r); };
    x.strokeStyle = "rgb(255 255 255 / .85)";
    x.lineWidth = 7;
    rr(20, 18); x.stroke();
    x.lineWidth = 2;
    rr(34, 10); x.stroke();
    // 雪の結晶の紋章
    x.lineCap = "round";
    x.strokeStyle = "#fff";
    x.lineWidth = 9;
    x.shadowColor = "rgb(255 200 255 / .9)";
    x.shadowBlur = 24;
    flake(x, w / 2, h / 2, 108);
    x.lineWidth = 4;
    x.beginPath(); x.arc(w / 2, h / 2, 150, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 2;
    x.beginPath(); x.arc(w / 2, h / 2, 166, 0, Math.PI * 2); x.stroke();
    // 文字
    x.shadowBlur = 10;
    x.shadowColor = "rgb(40 20 80 / .6)";
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.font = '38px "Dela Gothic One", sans-serif';
    x.fillText("GOODS GACHA", w / 2, 96);
    x.font = '24px "Dela Gothic One", sans-serif';
    x.fillText("SNOW MIKU 2027", w / 2, h - 92);
    return c;
  };
  function flake(x, cx, cy, r) {
    x.save();
    x.translate(cx, cy);
    for (let k = 0; k < 6; k++) {
      x.rotate(Math.PI / 3);
      x.beginPath();
      x.moveTo(0, 0); x.lineTo(0, -r);
      x.moveTo(0, -r * 0.55); x.lineTo(r * 0.22, -r * 0.75);
      x.moveTo(0, -r * 0.55); x.lineTo(-r * 0.22, -r * 0.75);
      x.stroke();
    }
    x.restore();
  }

  let created = null;
  window.GACHA_3D = { create: () => (created ||= create().catch(() => null)), cardBack };

  async function create() {
    await loadThree();
    const THREE = window.THREE;
    const canvas = document.getElementById("pack3d");
    const trail = document.getElementById("trail");
    const tctx = trail.getContext("2d");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return null; // WebGL が使えない
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 0, 8);

    // 映り込み（箔に映る光）。明るい板を周りに置いた部屋を PMREM にする
    const pmrem = new THREE.PMREMGenerator(renderer);
    {
      const env = new THREE.Scene();
      env.add(new THREE.Mesh(new THREE.BoxGeometry(12, 12, 12), new THREE.MeshBasicMaterial({ color: 0x1a1533, side: THREE.BackSide })));
      const panel = (color, k, pos, size) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
        m.position.set(...pos);
        m.lookAt(0, 0, 0);
        env.add(m);
      };
      panel(0xffffff, 4, [0, 5, 2], [7, 2]);
      panel(0xff9bf0, 3, [-5, 0.5, 1.5], [2, 6]);
      panel(0x8edbe6, 3, [5, 0.5, 1.5], [2, 6]);
      panel(0xbfb5ff, 2, [0, -2, -5], [8, 3]);
      panel(0xffffff, 2.5, [0, 4, 4], [4, 1.2]); // 手前へ振り出したパック（棚のホバー）に映る
      panel(0xffffff, 0.6, [0, 0.5, 5.6], [4, 1.2]); // まっすぐのパックに映る。強くすると絵と文字が白く飛ぶので弱くし、明るさは照明（key）で出す
      scene.environment = pmrem.fromScene(env, 0.03).texture;
    }
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(2, 3.6, 6.1); // まっすぐのパックに、棚のホバーで前へ傾いたときと同じ角度で当たる高さ
    scene.add(key);
    const aura = new THREE.PointLight(0xffffff, 0, 5, 1.5); // 高レアのときパックの後ろからにじむ光・開けたときの光
    aura.position.set(0, 0, -0.6);
    scene.add(aura);

    // ---------- 形 ----------
    // MESH から、sides（1 が表、-1 が裏）の面を作る。面の組（group）は sides の順
    const makePack3d = (sides) => {
      const V = MESH.v.map(([x, y, z]) => [x * MS, (y - MY) * MS - H / 2, z * MS]);
      const sub = (a, b) => a.map((p, i) => p - b[i]);
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((p) => p / l); };
      const isBody = (f) => f.every((i) => MESH.v[i][1] >= MBODY[0] && MESH.v[i][1] <= MBODY[1]);
      // 辺 a→b の途中にある頂点の位置（0〜1。小さい順、重なりは1つにする）
      const between = (a, b) => {
        const d = sub(b, a), l = d.reduce((s, p) => s + p * p, 0);
        const ts = V.flatMap((v) => { const w = sub(v, a), t = w.reduce((s, p, i) => s + p * d[i], 0) / l; return t > 1e-6 && t < 1 - 1e-6 && Math.hypot(...w.map((p, i) => p - d[i] * t)) < 1e-6 ? [+t.toFixed(6)] : []; });
        return [...new Set(ts)].sort((p, q) => p - q);
      };
      const pos = [], nor = [], uv = [], groups = [];
      for (const side of sides) {
        const start = pos.length / 3;
        // その側の面を、その側から見て左回りにそろえる。corner：角ごとの、その角をはさむ2辺の向き
        const faces = MESH.f.filter((f) => !isBody(f) || f.reduce((s, i) => s + MESH.v[i][2], 0) * side > 0).flatMap((f) => {
          const area = f.reduce((s, i, k) => { const [a, b] = [V[i], V[f[(k + 1) % f.length]]]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
          return Math.abs(area) < 1e-9 ? [] : [{ f: area * side > 0 ? f : [...f].reverse(), body: isBody(f) }]; // つぶれた面は捨てる
        });
        const corner = (f, k) => [sub(V[f[(k + 1) % f.length]], V[f[k]]), sub(V[f[(k + f.length - 1) % f.length]], V[f[k]])].map(unit);
        // 胴体は、同じ頂点を使う面の向きを（角の大きさで重みを付けて）平均し、なめらかに光らせる
        const soft = new Map();
        for (const { f, body } of faces) if (body) f.forEach((i, k) => {
          const [a, b] = corner(f, k), n = unit(cross(a, b)), w = Math.acos(Math.max(-1, Math.min(1, a.reduce((s, p, e) => s + p * b[e], 0))));
          soft.set(i, (soft.get(i) ?? [0, 0, 0]).map((p, e) => p + n[e] * w));
        });
        // 圧着とタブは面ごとの向き。頂点が山と谷だけにあるので、平均すると波が消えて平らに光る
        for (const { f, body } of faces) {
          const n = f.map((i, k) => unit(body ? soft.get(i) : cross(...corner(f, k))));
          const put = (tri) => tri.forEach(([[x, y, z], m]) => {
            pos.push(x, y, z + 0.0015 * side); // 1枚の面を表と裏に使う所が、重なってちらつかないように離す
            nor.push(...m);
            uv.push(0.5 + (x / W) * side, (y + H / 2) / HT);
          });
          for (let k = 1; k < f.length - 1; k++) {
            const tri = [0, k, k + 1].map((c) => [V[f[c]], n[c]]);
            // 胴体の長い辺の途中に圧着の頂点があれば、そこで割る（割らないと、境目に細かいすき間がちらつく）
            const e = body ? [0, 1, 2].find((q) => between(tri[q][0], tri[(q + 1) % 3][0]).length) : undefined;
            if (e === undefined) { put(tri); continue; }
            const [a, b, c] = [tri[e], tri[(e + 1) % 3], tri[(e + 2) % 3]];
            const line = [0, ...between(a[0], b[0]), 1].map((t) => [0, 1].map((w) => a[w].map((p, i) => p + (b[w][i] - p) * t)));
            for (let q = 1; q < line.length; q++) put([line[q - 1], line[q], c]);
          }
        }
        groups.push([start, pos.length / 3 - start]);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      groups.forEach(([s, c], m) => g.addGroup(s, c, m));
      return g;
    };
    const packGeo = makePack3d([1, -1]); // 切るパック
    const packFront = makePack3d([1]); // 棚に掛けたパック（見えない裏の面は作らない。取ったら packGeo に替える）

    // ---------- 絵（canvas に描いて貼る） ----------
    // 書体は字の範囲ごとに分かれて届くので、パックに書く字を渡して読む（渡さないと漢字だけ端末の書体になる）。
    // 書体の CSS は後から届くので、見つかるまで少しずつ待つ（最大2.5秒）
    const fontReady = (async () => {
      for (const end = performance.now() + 2500; performance.now() < end; ) {
        const got = await Promise.race([
          document.fonts?.load('100px "Dela Gothic One"', "単発連予算¥0123456789,GOODSACHNWMIKU").catch(() => []),
          new Promise((r) => setTimeout(r, Math.max(0, end - performance.now()))),
        ]);
        if (got?.length) return;
        await new Promise((r) => setTimeout(r, 100));
      }
    })();
    const texCache = new Map();
    const fitText = (x, text, maxW, size, y, outline) => {
      x.font = `${size}px "Dela Gothic One", sans-serif`;
      const w = x.measureText(text).width;
      if (w > maxW) x.font = `${Math.floor((size * maxW) / w)}px "Dela Gothic One", sans-serif`;
      if (outline) {
        x.strokeStyle = outline;
        x.lineJoin = "round";
        x.lineWidth = 6 + size * 0.07;
        x.strokeText(text, 256, y);
      }
      x.fillText(text, 256, y);
    };
    // 絵は 1 = 512px。袋の部分は、文字と柄を置いた 768px の上下に同じだけ余白（PAD）を足した高さ
    const HEADPX = HEAD * 512, PAD = (H * 512 - 768) / 2;
    const art = (kind, name, back, sub = "") => {
      const key = `${kind}|${name}|${sub}|${back}`;
      if (texCache.has(key)) return texCache.get(key);
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = Math.round(HT * 512);
      const x = c.getContext("2d");
      const g = x.createLinearGradient(0, 0, 512, c.height);
      const stops = THEMES[kind] || THEMES[1];
      stops.forEach((s, i) => (Array.isArray(s) ? g.addColorStop(s[1], s[0]) : g.addColorStop(i / (stops.length - 1), s))); // [色, 位置] か、等間隔に並べる色
      x.fillStyle = g;
      x.fillRect(0, 0, 512, c.height);
      x.translate(0, HEADPX + PAD); // 袋の部分は y が -PAD〜768 + PAD。ヘッダーはその上
      // 斜めの光の帯
      x.save();
      x.translate(256, 384);
      x.rotate(-0.55);
      for (let i = 0; i < 6; i++) {
        x.fillStyle = `rgb(255 255 255 / ${0.06 + (i % 3) * 0.05})`;
        x.fillRect(-700 + i * 230, -900, 30 + (i % 3) * 30, 1800);
      }
      x.restore();
      // 雪の結晶
      x.strokeStyle = "rgb(255 255 255 / .45)";
      x.lineWidth = 3;
      x.lineCap = "round";
      [[80, 150, 34], [430, 120, 22], [440, 560, 40], [70, 600, 26], [300, 690, 18], [180, 300, 14], [400, 330, 16]].forEach(([cx, cy, r]) => flake(x, cx, cy, back ? r * 1.2 : r));
      // 上下の圧着（上はヘッダーまで続く）
      const band = CRIMP * H * 512, pitch = 512 / RIDGES, top = -PAD, bottom = 768 + PAD;
      x.fillStyle = "rgb(255 255 255 / .28)";
      for (let k = 0; k <= RIDGES; k++) { const l = (k - 0.25) * pitch; x.fillRect(l, top - HEADPX, pitch / 2, band + HEADPX); x.fillRect(l, bottom - band, pitch / 2, band); } // 凹凸の山に重なる筋
      x.fillStyle = "rgb(255 255 255 / .5)";
      x.fillRect(0, top + band - 3, 512, 3);
      x.fillRect(0, bottom - band, 512, 3);
      // 吊り穴の周りの補強（白い縁。穴はシェーダーで抜く）
      const hw = (HOLE_W + HOLE_R + 0.03) * 512, hh = (HOLE_C + 0.025) * 512;
      x.fillStyle = "rgb(255 255 255 / .6)";
      x.beginPath();
      x.roundRect(256 - hw, top - (HOLE_Y - H / 2) * 512 - hh, hw * 2, hh * 2, hh);
      x.fill();
      // 文字
      x.textAlign = "center";
      x.textBaseline = "middle";
      const outline = OUTLINE[kind] || OUTLINE[1];
      x.fillStyle = "#fff";
      x.shadowColor = `${outline}80`;
      x.shadowBlur = 14;
      if (!back) {
        fitText(x, "GOODS GACHA", 380, 44, 190, outline);
        // 中央の輪
        x.save();
        x.shadowBlur = 0;
        x.strokeStyle = outline;
        x.lineWidth = 5;
        x.beginPath();
        x.arc(256, 410, 150, 0, Math.PI * 2);
        x.stroke();
        x.lineWidth = 2;
        x.beginPath();
        x.arc(256, 410, 136, 0, Math.PI * 2);
        x.stroke();
        x.restore();
        fitText(x, name, 250, 110, sub ? 380 : 415, outline);
        if (sub) fitText(x, sub, 240, 56, 470, outline); // 予算の金額
        fitText(x, "SNOW MIKU 2027", 400, 26, 625, outline);
      } else {
        fitText(x, "SM27", 300, 120, 360, outline);
        x.font = '22px sans-serif';
        x.fillText("UNOFFICIAL FAN-MADE", 256, 460);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texCache.set(key, t);
      return t;
    };
    // カード：角の丸い薄い板（表・裏は同じ裏の絵。表は HTML のカードに引き継いでから見せる）
    const cardGeo = (() => {
      // 縁の点（左回り）。角は、角の点へ引っ張る二次曲線を8等分
      const X = CW / 2, Y = CH / 2, Z = 0.002, N = 8;
      const rim = [];
      [[X, -Y, -CR, 0, 0, CR], [X, Y, 0, -CR, -CR, 0], [-X, Y, CR, 0, 0, -CR], [-X, -Y, 0, CR, CR, 0]].forEach(([x, y, ax, ay, bx, by]) => {
        for (let k = 0; k <= N; k++) {
          const t = k / N, a = (1 - t) * (1 - t), b = t * t;
          rim.push([x + ax * a + bx * b, y + ay * a + by * b]);
        }
      });
      const pos = [], uv = [];
      const put = ([x, y], z) => { pos.push(x, y, z); uv.push(x / CW + 0.5, y / CH + 0.5); };
      for (let i = 1; i < rim.length - 1; i++) {
        put(rim[0], Z); put(rim[i], Z); put(rim[i + 1], Z); // 表
        put(rim[0], -Z); put(rim[i + 1], -Z); put(rim[i], -Z); // 裏
      }
      const faces = pos.length / 3;
      rim.forEach((a, i) => { // 側面
        const b = rim[(i + 1) % rim.length];
        put(a, -Z); put(b, -Z); put(b, Z);
        put(a, -Z); put(b, Z); put(a, Z);
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.addGroup(0, faces, 0);
      g.addGroup(faces, pos.length / 3 - faces, 1);
      g.computeVertexNormals();
      return g;
    })();

    // ---------- 材質（箔。切り口の線で描く・描かないを分ける） ----------
    const packMat = (map, U) => {
      const m = new THREE.MeshPhysicalMaterial({
        map,
        metalness: 0.35,
        roughness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        iridescence: 0.8,
        iridescenceIOR: 1.5,
        side: THREE.DoubleSide,
        transparent: true,
        forceSinglePass: true, // 付けないと、裏と表の2回に分けて描き、そのたびにシェーダーを選び直す（とても重い）
      });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vPackP;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPackP = position.xy;");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vPackP;\nuniform sampler2D cutMap;\nuniform float cutSide;\nuniform float cutGlow;\nuniform vec2 packSize;")
          .replace(
            "#include <clipping_planes_fragment>",
            `#include <clipping_planes_fragment>
            float packPy = vPackP.y / packSize.y + 0.5;
            vec4 packCut = texture2D(cutMap, vec2(vPackP.x / packSize.x + 0.5, packPy * ${(H / HT).toFixed(4)}));
            if (cutSide != 0.0 && (packCut.r - 0.5) * cutSide > 0.0) discard;
            float packTooth = ${(TOOTH / H).toFixed(4)} * abs(fract((vPackP.x / packSize.x + 0.5) * ${TEETH}.0) * 2.0 - 1.0);
            if (packPy < packTooth || packPy > ${(HT / H).toFixed(4)} - packTooth) discard;
            vec2 packHq = vPackP - vec2(0.0, ${HOLE_Y.toFixed(4)});
            if (min(length(vec2(max(abs(packHq.x) - ${HOLE_W.toFixed(4)}, 0.0), packHq.y)) - ${HOLE_R.toFixed(4)}, length(packHq) - ${HOLE_C.toFixed(4)}) < 0.0) discard;`
          )
          .replace(
            "#include <emissivemap_fragment>",
            "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.85, 1.0) * cutGlow * 1.8 * smoothstep(0.0, 1.0, packCut.g);"
          );
      };
      m.customProgramCacheKey = () => "sm27-pack";
      return m;
    };

    // 切り口の絵（切るたびに描き直す。書き方は drawCut）
    const cutTex = (() => {
      const c = document.createElement("canvas");
      c.width = 384;
      c.height = Math.round((384 * HT) / W);
      return Object.assign(new THREE.CanvasTexture(c), { generateMipmaps: false, minFilter: 1006 }); // 1006：LinearFilter
    })();

    // ---------- パック ----------
    let packs = [];
    const makePack = (geo, kind, name, sub) => {
      const packSize = { value: new THREE.Vector2(W, H) };
      const cutGlow = { value: 0 };
      const Ub = { cutMap: { value: cutTex }, packSize, cutGlow, cutSide: { value: 0 } };
      const front = art(kind, name, false, sub), back = art(kind, name, true);
      const mats = [packMat(front, Ub), packMat(back, Ub)];
      const group = new THREE.Group();
      const body = new THREE.Mesh(geo, mats);
      group.add(body);
      scene.add(group);
      return {
        group, body, top: null, Ub, front, back, mats: [...mats],
        pos: new THREE.Vector3(0, -6, 0), rot: new THREE.Vector3(), scale: 1, hover: 0, gone: false,
      };
    };
    // 封（線の上）。切るパックにだけ付ける
    const addTop = (p) => {
      const Ut = { ...p.Ub, cutSide: { value: -1 } };
      const mats = [packMat(p.front, Ut), packMat(p.back, Ut)];
      p.top = new THREE.Mesh(packGeo, mats);
      p.top.visible = false;
      p.group.add(p.top);
      p.mats.push(...mats);
    };
    const disposePack = (p) => {
      scene.remove(p.group);
      p.mats.forEach((m) => m.dispose());
      p.cards?.forEach((c) => c.removeFromParent());
    };

    // ---------- 棚（フックだけ。壁は描かず、後ろのアプリの画面にフックが付いているように見せる） ----------
    const canvasTex = (w, h, draw) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d"), w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    let dropTex = null;
    // パックが後ろ（アプリの画面）に落とす影
    const dropTexture = () => (dropTex ||= canvasTex(128, 192, (x) => {
      x.shadowColor = "rgb(30 20 60 / .55)";
      x.shadowBlur = 18;
      x.fillStyle = "rgb(30 20 60 / .55)";
      x.beginPath(); x.roundRect(26, 26, 76, 140, 6); x.fill();
    }));
    // フックの3つの部品を1つの形にまとめる（別々に描くと、描画の回数が3倍になる）
    const hookGeo = ((parts) => {
      const at = { position: [], normal: [] }, idx = [];
      for (const g of parts) {
        const base = at.position.length / 3;
        for (const k in at) at[k].push(...g.attributes[k].array);
        idx.push(...Array.from(g.index.array, (i) => i + base));
      }
      const g = new THREE.BufferGeometry();
      for (const k in at) g.setAttribute(k, new THREE.Float32BufferAttribute(at[k], 3));
      g.setIndex(idx);
      return g;
    })([
      new THREE.CylinderGeometry(ROD_R, ROD_R, ROD, 12).rotateX(Math.PI / 2).translate(0, 0, ROD / 2), // 棒
      new THREE.CylinderGeometry(ROD_R, ROD_R, 0.07, 12).translate(0, 0.035, ROD), // 先の立ち上がり
      new THREE.BoxGeometry(0.1, 0.16, 0.02).translate(0, -0.03, 0.01), // 後ろに留める板
    ]);
    const dropGeo = new THREE.PlaneGeometry(W * 1.3, HT * 1.15);
    let shelf = null; // { group, hooks: [{ id, parts, drop, packs（後ろから前） }], mats }
    let focus = -1; // マウス・矢印キーで選んでいるフック
    const buildShelf = (list) => {
      const group = new THREE.Group();
      const mats = [];
      const mat = (m) => (mats.push(m), m);
      const hookMat = mat(new THREE.MeshStandardMaterial({ color: 0xe6e4ee, metalness: 1, roughness: 0.22, transparent: true }));
      const dropMat = mat(new THREE.MeshBasicMaterial({ map: dropTexture(), toneMapped: false, transparent: true, depthWrite: false }));
      const hooks = list.map((k) => {
        const parts = new THREE.Mesh(hookGeo, hookMat);
        const drop = new THREE.Mesh(dropGeo, dropMat);
        group.add(parts, drop);
        const h = { id: k.id, parts, drop };
        h.packs = Array.from({ length: STACK }, (_, j) => {
          const p = makePack(packFront, k.kind, k.name, k.sub);
          p.body.renderOrder = -1 - j; // 手前のパックから描く（隠れた所を塗らずに済む）
          Object.assign(p, { hookOf: h, pivot: new THREE.Vector3(), swing: (Math.random() - 0.5) * 0.07, lean: (Math.random() - 0.5) * 0.03, phase: Math.random() * 6 });
          packs.push(p);
          return p;
        });
        return h;
      });
      scene.add(group);
      shelf = { group, hooks, mats };
    };
    const disposeShelf = (sh) => {
      if (sh.done) return;
      sh.done = true;
      scene.remove(sh.group);
      sh.mats.forEach((m) => m.dispose());
    };
    // 横長の画面は1段、縦長は2つずつ2段。パックはフックの棒に、奥から手前へ重ねて掛ける
    const shelfLayout = () => {
      const hs = shelf.hooks, n = hs.length;
      const rows = portrait() && n > 3 ? [hs.slice(0, Math.floor(n / 2)), hs.slice(Math.floor(n / 2))] : [hs];
      const GX = W + 0.3, GY = HT + 0.2; // パックの間隔（横・縦）
      // 上の見出しと、下の「閉じる」・注意書き（HTML）の分をあける。下のほうが広いので、その差の半分だけ上へずらす
      const TOP = 64, BOTTOM = 140, ch = canvas.clientHeight || innerHeight;
      const natural = (rows.length - 1) * GY + HT + 0.55;
      const h0 = natural / Math.max(0.5, 1 - (TOP + BOTTOM) / ch);
      const up = ((BOTTOM - TOP) / 2 / ch) * h0;
      rows.forEach((row, r) => row.forEach((h, k) => {
        const x = (k - (row.length - 1) / 2) * GX;
        const mid = ((rows.length - 1) / 2 - r) * GY + up; // パック（ヘッダーまで）の真ん中の高さ
        const y = mid + HANG - HEAD / 2; // フックの棒の高さ
        h.parts.position.set(x, y, 0);
        h.drop.position.set(x + 0.06, mid - 0.07, 0.004);
        h.packs.forEach((p, j) => p.pivot.set(x, y, 0.12 + j * 0.08));
      }));
      view = { w: Math.max(...rows.map((r) => r.length)) * GX + 0.2, h: h0 };
    };
    const setFocus = (i) => {
      focus = i;
      packs.forEach((q) => (q.hoverOn = false));
      const h = shelf?.hooks[i];
      if (h) h.packs[h.packs.length - 1].hoverOn = true;
    };

    // ---------- 画面の大きさ・カメラ ----------
    let view = { w: 4, h: 3 }; // いま画面に収めたい範囲（ワールドの大きさ）
    const fit = () => {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dpr = Math.min(devicePixelRatio, 2);
      trail.width = w * dpr;
      trail.height = h * dpr;
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const camDist = () => {
      const t = Math.tan((camera.fov * Math.PI) / 360);
      return Math.max(view.h / 2 / t, view.w / 2 / (t * camera.aspect));
    };
    new ResizeObserver(() => { if (active) { fit(); layout(); } }).observe(canvas);

    // ---------- 並べ方 ----------
    let phase = "idle"; // "shelf" | "cut" | "out"
    let chosen = null;
    const portrait = () => camera.aspect < 0.9;
    const layout = () => {
      if (phase === "shelf" && shelf) shelfLayout();
      else if (phase === "cut" && chosen) {
        // 中の束が HTML の束の位置・大きさに重なるところへ（カメラは選んだときの位置で止める）
        const f = fitDeck();
        if (f) chosen.pos.copy(f.center).y -= CARD_Y;
        else chosen.pos.set(0, 0, camera.position.z - camDist());
        chosen.rot.set(0, 0, 0);
      }
    };
    // deck() の位置にカードが見える、ワールドの位置（center）
    let deckOf = null;
    const fitDeck = () => {
      const d = deckOf?.();
      if (!d?.rect?.width) return null;
      camera.updateMatrixWorld();
      const r0 = canvas.getBoundingClientRect();
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      const dist = (CW * r0.width) / (d.rect.width * 2 * tan * camera.aspect); // カードの幅が rect の幅に見える距離
      aim(d.rect.left + d.rect.width / 2, d.rect.top + d.rect.height / 2);
      const center = ray.origin.clone().addScaledVector(ray.direction, dist / -ray.direction.z);
      return { center };
    };
    // 中のカードの束（パックの中でまっすぐ重ねる。cards[0] が一番上）
    let cardMats = null; // [面, 縁]。捨てずに使い回す（捨てると、次のときにシェーダーを作り直す）
    const cardMat = () => {
      if (cardMats) return cardMats;
      const map = Object.assign(new THREE.CanvasTexture(cardBack()), { colorSpace: THREE.SRGBColorSpace, anisotropy: renderer.capabilities.getMaxAnisotropy() });
      // 束は奥行きを書かずに袋より先に描く（下のカードから）。袋のふくらみの薄い所（縁・圧着の近く）でカードの角が
      // 袋の面より手前に出ても、袋が重なる所は必ず袋が上に描かれ、突き抜けて見えない
      const edge = new THREE.MeshStandardMaterial({ color: 0xf4f0ff, roughness: 0.5, depthWrite: false });
      // 面は照明・トーンマップを掛けない（引き継ぐ HTML のカードの裏と同じ色に見せる）
      const face = new THREE.MeshBasicMaterial({ map, toneMapped: false, depthWrite: false });
      return (cardMats = [face, edge]);
    };
    const fillCards = (p, n) => {
      p.cards = Array.from({ length: Math.min(n, 4) }, (_, i) => {
        const c = new THREE.Mesh(cardGeo, cardMat());
        c.renderOrder = -10 - i;
        c.position.set(0, CARD_Y, 0.006 - i * 0.004);
        p.group.add(c);
        return c;
      });
    };

    // ---------- 指・マウス ----------
    const ray = new THREE.Ray();
    const pointer = { x: 0, y: 0, in: false };
    // カメラから画面の点へ向かう線
    const aim = (cx, cy) => {
      const r = canvas.getBoundingClientRect();
      ray.origin.setFromMatrixPosition(camera.matrixWorld);
      ray.direction.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0.5).unproject(camera).sub(ray.origin).normalize();
    };
    // 画面の点にある一番手前のパック（三角形ごとには調べず、縁の通る面の四角で見る）
    const hit = (e) => {
      let best = null, near = Infinity;
      for (const p of packs) {
        if (p.gone) continue;
        const at = toUv(p, e.clientX, e.clientY);
        if (at && at[0] >= 0 && at[0] <= 1 && at[1] >= 0 && at[1] <= HT / H && at[2] < near) [best, near] = [p, at[2]];
      }
      return best;
    };
    // 画面の点を、パックの面（ローカルの z=0）の上の (u, v) と、カメラからの距離に
    const toUv = (p, cx, cy) => {
      aim(cx, cy);
      const n = new THREE.Vector3(0, 0, 1).applyQuaternion(p.group.getWorldQuaternion(new THREE.Quaternion()));
      const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, p.group.getWorldPosition(new THREE.Vector3()));
      const at = ray.intersectPlane(plane, new THREE.Vector3());
      if (!at) return null;
      const d = at.distanceTo(ray.origin);
      p.group.worldToLocal(at);
      return [at.x / (W * p.group.scale.x) + 0.5, at.y / (H * p.group.scale.y) + 0.5, d];
    };
    const toScreen = (p, u, v) => {
      const w = p.group.localToWorld(new THREE.Vector3((u - 0.5) * W, (v - 0.5) * H, T)).project(camera);
      return [((w.x + 1) / 2) * canvas.clientWidth, ((1 - w.y) / 2) * canvas.clientHeight];
    };

    const coarse = matchMedia("(pointer: coarse)");
    // 切る場面では、画面の端から始めた指で「戻る」が動かないようにする（iOS の Safari。Android のジェスチャーはページからは止められない）
    canvas.addEventListener("touchstart", (e) => {
      const x = e.touches[0].clientX;
      if (phase === "cut" && waitCut && e.cancelable && (x < 32 || x > innerWidth - 32)) e.preventDefault();
    }, { passive: false });
    let stroke = null; // 引いている線（画面の点）
    let fading = []; // 消えていく線
    let waitPick = null, waitCut = null;
    let down = null;
    canvas.addEventListener("pointerdown", (e) => {
      down = { x: e.clientX, y: e.clientY };
      if (phase === "cut" && waitCut) {
        stroke = [[e.clientX, e.clientY, performance.now()]];
        canvas.setPointerCapture(e.pointerId);
        cutOpts?.onDrawStart?.();
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      pointer.in = true;
      if (phase === "shelf" && shelf) {
        const h = e.pointerType === "mouse" ? hit(e)?.hookOf : null;
        if (h || e.pointerType === "mouse") setFocus(h ? shelf.hooks.indexOf(h) : -1);
        canvas.style.cursor = h ? "pointer" : "";
      }
      if (stroke) {
        const prev = stroke[stroke.length - 1], now = performance.now();
        stroke.push([e.clientX, e.clientY, now]);
        // 切る音のため、引く速さ（px/ms）を渡す
        cutOpts?.onDraw?.(Math.hypot(e.clientX - prev[0], e.clientY - prev[1]) / Math.max(now - prev[2], 1));
      }
    });
    canvas.addEventListener("pointerleave", () => { pointer.in = false; if (shelf) setFocus(-1); });
    canvas.addEventListener("pointerup", (e) => {
      if (phase === "shelf" && waitPick && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12) {
        const h = hit(e)?.hookOf;
        if (h) choose(h);
      }
      if (stroke) {
        const s = stroke;
        stroke = null;
        fading.push(s);
        cutOpts?.onDrawEnd?.();
        tryCut(s);
      }
      down = null;
    });
    canvas.addEventListener("pointercancel", () => { stroke = null; down = null; cutOpts?.onDrawEnd?.(); });
    addEventListener("keydown", (e) => {
      if (!active || e.target.closest?.("a, button, input, select")) return;
      if (phase === "shelf" && waitPick && shelf) {
        // 矢印キーでフックを選び、Enter・Space で取る
        const n = shelf.hooks.length, d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); setFocus(focus < 0 ? (d > 0 ? 0 : n - 1) : (focus + d + n) % n); }
        else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(shelf.hooks[Math.max(0, focus)]); }
        return;
      }
      if (e.key !== "Enter" && e.key !== " ") return;
      if (phase === "cut" && waitCut) { e.preventDefault(); doCut(cutLine(Array.from({ length: 33 }, (_, k) => [k / 26 - 0.6, (GUIDE_V - 0.5) * H + 0.02 * Math.sin(k * 0.7)]))); }
    });

    let camFix = null; // 切る場面ではカメラを動かさない（中の束を画面の決まった位置に合わせるため）
    // フック h の一番手前のパックを取る：すぐ切る位置（画面の真ん中）へ動く（cut が位置を決める）。棚とほかのパックは消え、後ろの暗い舞台が見えてくる
    const choose = (h) => {
      const r = waitPick;
      if (!r || !h) return;
      waitPick = null;
      const p = h.packs.pop();
      chosen = p;
      camFix = camera.position.z;
      p.pivot = null;
      p.body.geometry = packGeo;
      p.body.renderOrder = -1 - STACK; // 取ったパックを先に描く（後ろで消えていくパックの、隠れた所を塗らない）
      p.pos.copy(p.group.position);
      p.rot.set(0, 0, 0);
      const others = packs.filter((q) => q !== p);
      others.forEach((q) => { q.gone = true; });
      setFocus(-1);
      p.hoverOn = false;
      canvas.style.cursor = "";
      const sh = shelf;
      shelf = null;
      tween(300, (k) => [...sh.mats, ...others.flatMap((q) => q.mats)].forEach((m) => (m.opacity = 1 - k))).then(() => {
        disposeShelf(sh);
        others.forEach(disposePack);
        packs = packs.filter((q) => !others.includes(q));
      });
      phase = "cut";
      r(h.id);
    };

    // 引いた線（パックの面の上の点 [x, y]）から切り口を作る。向きも曲がり方も問わない（折り返しても、その形のまま切る）。
    // path：切り口の点の並び、dir：線の始めと終わりを結ぶ向き（足りない先はこの向きにまっすぐ延ばす）、side：封の側の向き（dir に垂直で、上側）。
    // パックの上を通った範囲が CUT_LEN より小さければ null
    const cutLine = (raw) => {
      const over = ([x, y], m) => Math.abs(x) <= W / 2 + m && y >= -H / 2 - m && y <= H / 2 + HEAD + m;
      // 指の速さで点の間隔が変わるので、等間隔に置き直す
      let pts = [];
      for (let i = 1; i < raw.length; i++) {
        const [a, b] = [raw[i - 1], raw[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.01);
        for (let k = 1; k <= n; k++) pts.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
      }
      const size = (q, i) => Math.max(...q.map((p) => p[i])) - Math.min(...q.map((p) => p[i]));
      const inside = pts.filter((q) => over(q, 0));
      if (!inside.length || Math.hypot(size(inside, 0), size(inside, 1)) < CUT_LEN) return null;
      // パックの外の余分を落とし、手の細かい震えだけをならす
      const on = pts.map((q) => over(q, 0.1));
      pts = pts.slice(on.indexOf(true), on.lastIndexOf(true) + 1);
      for (let pass = 0; pass < 3; pass++) pts = pts.map((q, k) => (k && k < pts.length - 1 ? [0, 1].map((e) => (pts[k - 1][e] + q[e] * 2 + pts[k + 1][e]) / 4) : q));
      const end = pts[pts.length - 1];
      let d = [end[0] - pts[0][0], end[1] - pts[0][1]];
      if (Math.hypot(...d) < 0.1) d = size(pts, 0) >= size(pts, 1) ? [1, 0] : [0, 1]; // 輪のように始めへ戻ってきた線
      const l = Math.hypot(...d);
      d = [d[0] / l, d[1] / l];
      if (d[0] < 0) { d = [-d[0], -d[1]]; pts.reverse(); } // どちらから引いても、上側を封にする
      return { path: pts, dir: d, side: [-d[1], d[0]], mid: pts.filter((q) => over(q, 0))[inside.length >> 1] ?? inside[inside.length >> 1] };
    };
    // 切り口の絵：赤は封の側、緑は線の近く（切り口の光）。シェーダーがこれを見て、本体と封に分ける
    const drawCut = ({ path, dir, side }) => {
      const c = cutTex.image, x = c.getContext("2d"), K = c.width / W;
      const far = (p, a, b) => [p[0] + dir[0] * a + side[0] * b, p[1] + dir[1] * a + side[1] * b];
      const a = far(path[0], -5, 0), b = far(path[path.length - 1], 5, 0);
      const trace = (q) => { x.beginPath(); q.forEach(([u, v]) => x.lineTo((u + W / 2) * K, (H / 2 + HEAD - v) * K)); };
      x.globalCompositeOperation = "source-over";
      x.fillStyle = "#000";
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = "#f00";
      trace([a, ...path, b, far(b, 0, 10), far(a, 0, 10)]);
      x.fill();
      x.globalCompositeOperation = "lighter";
      x.lineJoin = "round";
      x.strokeStyle = "rgb(0 32 0)";
      trace([a, ...path, b]);
      for (let w = 1; w <= 8; w++) { x.lineWidth = w * 0.0105 * K; x.stroke(); }
      cutTex.needsUpdate = true;
    };
    const tryCut = (s) => {
      if (!waitCut || !chosen) return;
      const len = s.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0);
      if (len < 25) return; // 触っただけ
      const line = cutLine(s.map(([x, y]) => toUv(chosen, x, y)).filter(Boolean).map(([u, v]) => [(u - 0.5) * W, (v - 0.5) * H]));
      if (line) doCut(line);
      else wiggle();
    };
    const wiggle = () => {
      if (!chosen) return;
      const p = chosen;
      tween(450, (k) => (p.shake = Math.sin(k * Math.PI * 6) * 0.06 * (1 - k)), (k) => k);
    };

    let cutOpts = null;
    const doCut = async (line) => {
      const r = waitCut;
      if (!r || !chosen) return;
      waitCut = null;
      const p = chosen;
      const o = cutOpts;
      const { path, dir, side, mid } = line; // 封は side へ、本体はその逆へ飛ぶ
      drawCut(line);
      p.Ub.cutSide.value = 1;
      p.top.visible = true;
      p.Ub.cutGlow.value = 1;
      o.onCut?.();
      phase = "out";
      // 中のカードは、いまの位置（HTML の束と同じ位置）に残す
      const f = fitDeck();
      p.cards?.forEach((c, i) => {
        scene.attach(c);
        if (!f) return;
        const from = c.position.clone(), q0 = c.quaternion.clone();
        const to = f.center.clone().add(new THREE.Vector3(0, 0, 0.006 - i * 0.004));
        const q1 = new THREE.Quaternion();
        tween(380, (k) => { c.position.lerpVectors(from, to, k); c.quaternion.slerpQuaternions(q0, q1, k); });
      });
      tween(350, (k) => (p.Ub.cutGlow.value = 1 - k), (k) => k); // 切り口の光は、飛ぶまでに消える
      // 中から光（レア度の色）
      const color = new THREE.Color(o.color);
      aura.color.copy(color);
      aura.position.copy(p.group.position).z -= 0.6;
      beam.material.color.copy(color);
      beam.position.copy(p.group.localToWorld(new THREE.Vector3(mid[0] + side[0] * 0.15, mid[1] + side[1] * 0.15, 0.02)));
      beam.material.rotation = Math.atan2(dir[1], dir[0]);
      beam.visible = true;
      // 切り口からにじむ程度の、線に沿って細長い光（強くしすぎない）
      const glow0 = aura.intensity;
      tween(350, (k) => {
        aura.intensity = glow0 + ((o.high ? 4.5 : 2) - glow0) * k;
        beam.scale.set(0.8 + 0.6 * k, 0.2 + (o.high ? 0.6 : 0.35) * k, 1);
        beam.material.opacity = 0.4 * k;
      });
      await wait(350); // 切ってから一拍おいて、袋が飛ぶ
      // 封と袋の本体は線の両側（横の線なら上と下）へ同時に飛び（同じ時間・同じ緩急で、同時に画面の外へ出る）、それに合わせて束は中央（deck() の新しい位置）へ動く
      o.onFly?.();
      const to = fitDeck()?.center;
      if (to) p.cards?.forEach((c, i) => {
        const a = c.position.clone(), b = to.clone().add(new THREE.Vector3(0, 0, 0.006 - i * 0.004));
        tween(650, (k) => c.position.lerpVectors(a, b, k), (k) => k * k * (3 - 2 * k));
      });
      // 切り口が画面の端を越えるまでの距離（傾く分の余裕を足す）
      const halfV = Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - p.group.position.z);
      const edge = (s) => Math.abs(side[0]) * halfV * camera.aspect + Math.abs(side[1]) * halfV - s * (side[0] * p.group.position.x + side[1] * p.group.position.y);
      const pad = 0.25 + 0.3 * Math.abs(side[0]);
      const off = path.map(([x, y]) => x * side[0] + y * side[1]);
      const up = edge(1) - Math.min(...off) + pad;
      const down = edge(-1) + Math.max(...off) + pad;
      await tween(650, (k) => {
        p.top.position.set((dir[0] * 0.12 + side[0] * up) * k, (dir[1] * 0.12 + side[1] * up) * k, 0.15 * k);
        p.top.rotation.set((dir[0] * -0.35 + side[0] * 0.15) * k, (dir[1] * -0.35 + side[1] * 0.15) * k, -0.25 * k);
        p.body.position.set(-side[0] * down * k, -side[1] * down * k, 0);
        p.body.rotation.set(dir[0] * 0.3 * k, dir[1] * 0.3 * k, 0);
        beam.material.opacity = 0.4 * (1 - k);
        aura.intensity *= 0.95;
      }, (k) => k * k);
      r(true);
    };

    // 開けたときの光（足し算で重ねる板）
    const beam = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const x = c.getContext("2d");
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgb(255 255 255 / 1)");
      g.addColorStop(0.3, "rgb(255 255 255 / .6)");
      g.addColorStop(1, "rgb(255 255 255 / 0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 128);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false }));
      s.renderOrder = 10; // いつも袋の手前に重ねる（奥行きで比べると、傾いた袋の面と交わった所で光が切れ、影のような境目が出る）
      s.visible = false;
      return s;
    })();
    scene.add(beam);

    // ---------- 時間で動かす ----------
    const tweens = new Set();
    const easeOut = (k) => 1 - Math.pow(1 - k, 3);
    const tween = (ms, fn, ease = easeOut) => new Promise((ok) => tweens.add({ t0: performance.now(), ms, fn, ease, ok }));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    let raf = 0, last = 0, active = false;
    const eul = new THREE.Euler(), v3 = new THREE.Vector3();
    // 1秒に60コマまでにする（90・120・144Hz などの画面で、描く量を増やさない）。due：次に描く時刻。画面の周期のわずかなずれ（SLACK）では飛ばさない
    const STEP = 1000 / 60, SLACK = 2.5;
    let due = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const late = now - due;
      if (late < -SLACK) return;
      due = late < SLACK || late > STEP ? now + STEP : due + STEP;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const t = now / 1000;
      for (const tw of tweens) {
        const k = Math.min(1, (now - tw.t0) / tw.ms);
        tw.fn(tw.ease(k));
        if (k >= 1) { tweens.delete(tw); tw.ok(); }
      }
      const damp = 1 - Math.exp(-dt * 7);
      packs.forEach((p, i) => {
        p.hover += ((p.hoverOn ? 1 : 0) - p.hover) * damp;
        const g = p.group;
        if (p.pivot) {
          // 棚：フックの棒（pivot）からぶら下がって、ゆっくり揺れる。マウスを載せた・矢印キーで選んだパックは、下を手前へ振り出す
          eul.set(p.lean - 0.35 * p.hover, Math.sin(t * 0.6 + p.phase) * 0.05, p.swing + Math.sin(t * 0.9 + p.phase) * 0.02);
          g.quaternion.setFromEuler(eul);
          g.position.copy(p.pivot).sub(v3.set(0, HANG, 0).applyQuaternion(g.quaternion));
          return;
        }
        const bob = phase === "cut" ? Math.sin(t * 1.2) * 0.02 : 0;
        const tilt = phase === "cut" && p === chosen && pointer.in && !stroke ? [pointer.y * -0.18, pointer.x * 0.25] : [0, 0];
        const move = 1 - Math.exp(-dt * 13); // 取ったパックは素早く真ん中へ
        g.position.x += (p.pos.x - g.position.x) * move;
        g.position.y += (p.pos.y + bob + p.hover * 0.12 - g.position.y) * move;
        g.position.z += (p.pos.z + p.hover * 0.3 - g.position.z) * move;
        g.rotation.x += (p.rot.x + tilt[0] + Math.sin(t * 0.9 + i) * 0.04 - g.rotation.x) * damp;
        g.rotation.y += (p.rot.y + tilt[1] + Math.sin(t * 0.7 + i * 2) * 0.08 - g.rotation.y) * damp;
        g.rotation.z += (p.rot.z + (p.shake || 0) - g.rotation.z) * Math.min(1, damp * 3);
      });
      if (phase === "cut" && chosen) aura.position.copy(chosen.group.position).z -= 0.6; // 高レアの後ろの光はパックについていく
      if (camFix != null) camera.position.z = camFix;
      else camera.position.z += (camDist() - camera.position.z) * (1 - Math.exp(-dt * 4));
      key.position.set(2 + pointer.x * 2, 3.6 + pointer.y * 2, 6.1);
      renderer.render(scene, camera);
      drawTrail(now);
    };

    // 引いている線（光る軌跡）と、切る目安の点線
    let inked = false; // 前のコマで何か描いたか（何も無いときは、画面いっぱいの消去もしない）
    const drawTrail = (now) => {
      const guide = phase === "cut" && waitCut && chosen && !stroke;
      const ink = !!(guide || stroke || fading.length);
      if (ink || inked) tctx.clearRect(0, 0, trail.width, trail.height);
      inked = ink;
      if (!ink) return;
      if (guide) {
        const inset = coarse.matches ? 0.2 : -0.1; // タッチの端末では、画面の端（戻るのジェスチャー）から離して内側に出す
        const [x0, y0] = toScreen(chosen, inset, GUIDE_V), [x1, y1] = toScreen(chosen, 1.1, GUIDE_V);
        tctx.save();
        tctx.setLineDash([8, 8]);
        tctx.lineDashOffset = -now / 40;
        tctx.strokeStyle = "rgb(255 255 255 / .8)";
        tctx.lineWidth = 2;
        tctx.beginPath(); tctx.moveTo(x0, y0); tctx.lineTo(x1, y1); tctx.stroke();
        tctx.restore();
        // 左から右へ流れる光の点
        const k = ((now / 1600) % 1);
        const e = k < 0.75 ? easeOut(k / 0.75) : 1;
        const a = k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25;
        const px = x0 + (x1 - x0) * e, py = y0 + (y1 - y0) * e;
        const g = tctx.createRadialGradient(px, py, 0, px, py, 18);
        g.addColorStop(0, `rgb(255 255 255 / ${a})`);
        g.addColorStop(1, "rgb(255 255 255 / 0)");
        tctx.fillStyle = g;
        tctx.beginPath(); tctx.arc(px, py, 18, 0, Math.PI * 2); tctx.fill();
        tctx.font = "22px sans-serif";
        tctx.fillStyle = "rgb(255 255 255 / .9)";
        tctx.textAlign = "right";
        tctx.textBaseline = "middle";
        tctx.fillText("✂", x0 - 6, y0);
      }
      const lines = stroke ? [...fading, stroke] : fading;
      fading = fading.filter((s) => now - s[s.length - 1][2] < 700);
      tctx.save();
      tctx.lineCap = tctx.lineJoin = "round";
      tctx.shadowColor = "#fff";
      tctx.shadowBlur = 14;
      for (const s of lines) {
        for (let i = 1; i < s.length; i++) {
          const age = (now - s[i][2]) / 700;
          if (age >= 1) continue;
          tctx.strokeStyle = `rgb(255 240 255 / ${1 - age})`;
          tctx.lineWidth = 5 * (1 - age) + 1;
          tctx.beginPath();
          tctx.moveTo(s[i - 1][0], s[i - 1][1]);
          tctx.lineTo(s[i][0], s[i][1]);
          tctx.stroke();
        }
      }
      tctx.restore();
    };

    const clear = () => {
      tweens.forEach((tw) => tw.ok());
      tweens.clear();
      packs.forEach(disposePack);
      packs = [];
      if (shelf) disposeShelf(shelf);
      shelf = null;
      focus = -1;
      canvas.style.cursor = "";
      chosen = null;
      camFix = null;
      deckOf = null;
      stroke = null;
      fading = [];
      beam.visible = false;
      aura.intensity = 0;
      waitPick?.(null);
      waitCut?.(null);
      waitPick = waitCut = null;
    };

    let gen = 0; // shelf・single・stop を呼んだ回数（字の読み込みを待つ間に次が呼ばれたら、前のは何もしない）
    const begin = async () => {
      clear();
      const my = ++gen;
      await fontReady;
      if (my !== gen) return false;
      active = true;
      fit();
      return true;
    };
    // 押したとき・切ったときに初めて使うもの（裏まである形・パックの裏の絵・カード・光のシェーダー）を、棚を出す前に一度だけ見えない大きさで描いて、
    // GPU に送っておく。押した瞬間にまとめて送ると、パックが動き出すところでコマ落ちする
    let warmed = false;
    const warmUp = () => {
      if (warmed) return;
      warmed = true;
      packs.forEach((p) => renderer.initTexture(p.back));
      renderer.initTexture(cutTex);
      const dots = [new THREE.Mesh(cardGeo, cardMat()), new THREE.Mesh(packGeo, [cardMat()[0], cardMat()[0]])];
      dots.forEach((m) => { m.scale.setScalar(1e-5); scene.add(m); });
      beam.material.opacity = 0;
      beam.visible = true;
      renderer.render(scene, camera);
      beam.visible = false;
      dots.forEach((m) => scene.remove(m));
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    return {
      async shelf(list) {
        if (!(await begin())) return null;
        phase = "shelf";
        buildShelf(list);
        layout();
        camera.position.z = camDist() + 2; // 少し引いたところから寄る
        warmUp();
        run();
        return new Promise((r) => (waitPick = r));
      },
      async single(kind, name, sub) {
        if (!(await begin())) return false;
        phase = "cut";
        chosen = makePack(packGeo, kind, name, sub);
        packs = [chosen];
        chosen.group.position.set(0, -4, 0);
        chosen.group.rotation.set(0.6, 0, 0);
        view = { w: 3 * 1.12 + 0.3, h: H * 1.35 };
        camera.position.z = camFix = camDist();
        warmUp();
        run();
        return true;
      },
      cut(opts) {
        cutOpts = opts;
        deckOf = opts.deck;
        if (chosen) {
          addTop(chosen);
          fillCards(chosen, opts.n);
          layout();
        }
        aura.color.set(opts.color);
        aura.intensity = opts.high ? 3 : 0; // 高レアは切る前から後ろがほんのり光る
        return new Promise((r) => (waitCut = r));
      },
      stop() {
        gen++;
        active = false;
        phase = "idle";
        clear();
        cancelAnimationFrame(raf);
        raf = 0;
        renderer.clear();
        tctx.clearRect(0, 0, trail.width, trail.height);
      },
    };
  }
})();
