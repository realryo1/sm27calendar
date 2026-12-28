// 会場マップ（map/index.html）
// 年のデータ（全ページ共通の ../assets/2027/data.js の window.TT_YEAR）を、データの整理（../assets/js/catalog.js）で分けて使う。ここは年に関係なく使う。
// 会場マップは公式の画像を使わず、データのブース・売り場の位置からSVGで描く。
// 一覧・しぼり込みはグッズのページ（../goods/goods.js）が受け持ち、ここはマップの描画と操作（拡大・移動・回す）だけ。
// ブース・売り場を押すと、グッズのページ（../goods/）のそのカードへ移る（下の「ページどうしのやりとり」）
(() => {
  const Y = window.TT_YEAR;
  if (!Y) return;
  const M = Y.map;
  const G = Y.goods;
  const C = window.TT_CATALOG(Y);

  // ---------- ページどうしのやりとり ----------
  // カレンダーの中（iframe）では、親（nav.js）にメッセージを送ってグッズのページに切り替えてもらい、取り次いでもらう（やりとりの中身は ../goods/goods.js の「ページどうしのやりとり」）。
  //   送る：{ type: "booth", id }（グッズに切り替えてそのカードへ）／{ type: "calendar", letter }（カレンダーに切り替えてその会場カードへ）／{ type: "ready" }（読み込み終わり）
  //   受ける：{ type: "pick", id, show }（showならそのブースを枠のまん中へ）／{ type: "hits", hits, active }（しぼり込みの結果）／{ type: "pin", name }（周辺の地図でそのピンを開く。カレンダーの「マップへ」）
  // 親が無いとき（このページを直接開いたとき）は、グッズのページを、ブースの番号つきのハッシュ（#booth-○○）で開く
  const EMBED = new URLSearchParams(location.search).has("embed"); // .is-embed は ../assets/js/embed.js が付ける
  const TALK = "booth"; // nav.js・../goods/goods.js と合わせる
  const embedded = EMBED && parent !== window;
  const tell = (msg) => parent.postMessage({ sm27: TALK, ...msg }, TT_UTIL.msgOrigin);
  const toGoods = (id) => {
    if (embedded) return tell({ type: "booth", id });
    const url = TT_UTIL.pageUrl("../goods/");
    url.search = location.search;
    url.hash = id ? `#booth-${id}` : "";
    location.assign(url);
  };
  const collabs = Y.calendar?.collabs ?? []; // 連動企画
  // カレンダーに切り替えて、その会場記号（連動企画は id）の会場カードへ（地図のピンのカードから）
  const toCalendar = (letter) => {
    if (embedded) return tell({ type: "calendar", letter });
    const url = TT_UTIL.pageUrl("../");
    url.hash = `#venue-${letter}`;
    location.assign(url);
  };

  // 高さは dvh ではなく innerHeight で決める（map.css の --app-h）
  const resize = () => document.documentElement.style.setProperty("--app-h", `${innerHeight}px`);
  window.addEventListener("resize", resize);
  resize();

  // 拡大したブースの通路の確認（コンソールの警告）は、手元で開いたときだけ行う。公開版では毎回は行わない
  const DEV = ["localhost", "127.0.0.1"].includes(location.hostname);

  // 会場のタブ（このデータのフロア）。データに osm があれば、先頭に周辺の地図（OpenStreetMap）を置き、開いたときはそれを出す
  const OSM = "osm";
  const TABS = [...(M.osm ? [{ floor: OSM, label: M.osm.label }] : []), ...M.floors.map((f) => ({ floor: f.id, label: f.label, sub: f.sub }))];

  // 画面の文言（年に関係しないもの）。日付・会場・注意書きなど、年ごとに変わるものはデータ側
  const TEXT = {
    floors: "会場",
    credit: "出典",
    zoom: { out: ["－", "縮小"], fit: ["全体", "全体を表示"], in: ["＋", "拡大"] },
    turn: ["回転", "マップを右へ90度回す"],
    osmOffline: "オフラインのため、地図は表示できません。",
    geo: ["現在地", "現在地を表示"],
    geoFar: "距離が離れています。それでも移動しますか？",
    pin: { open: "開場", start: "開演", lastEntry: "最終入場", noTime: "時間未発表", fan: "非公式", mikunavi: "ミクナビチェックイン", calendar: "カレンダーへ", goods: "グッズへ", menu: "メニューへ" },
  };

  const $ = (id) => document.getElementById(id);
  const { esc, glassBar } = window.TT_UTIL; // 共通の ../assets/js/util.js
  const r1 = (n) => Math.round(n * 10) / 10;
  const rad = (deg) => (deg * Math.PI) / 180;
  // 点 [x, y] を原点のまわりに deg 度、右回り（画面の向き。y は下向き）に回す
  const spin = ([x, y], deg) => {
    const c = Math.cos(rad(deg));
    const s = Math.sin(rad(deg));
    return [x * c - y * s, x * s + y * c];
  };
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  // ブースの種類と色・検索用の文字（boothInfo）などは catalog.js。データの書き写しの確認も catalog.js
  const { short, yen, onSale, boothBy, goodsAt, boothInfo: info, boothLabel } = C;
  const booths = G.booths;
  // 中にブースがある売り場（ガチャコーナー）。ブース → 売り場
  const spotOf = new Map(Object.entries(M.spots).flatMap(([id, s]) => (s.booths ?? []).map((no) => [no, id])));

  // ---------- 会場マップ ----------
  const FLOOR_DARK = true; // ダークモード時に会場マップの中身（床・区画・ブース）も暗くするか（false でライト配色）
  const $map = $("map");
  $map.classList.toggle("is-floor-light", !FLOOR_DARK);
  let floor = M.floors[0];
  let setFloorIndex = () => {};
  const tileOf = (f) => f.tile ?? [57, 35]; // ブースの大きさ（フロアごとのデータ。無ければ公式の会場マップのブースと同じ）
  // ブースの四角。データは [x, y]（大きさは tile）か、そのブースだけ大きさを変えるときは [x, y, 幅, 高さ]、
  // 傾けるときは [x, y, 幅, 高さ, 角度]（四角の中心で右回りに傾ける度。番号やブース名も一緒に傾く）
  const cellOf = (f, [x, y, w, h, deg]) => ({ x, y, w: w ?? tileOf(f)[0], h: h ?? tileOf(f)[1], deg: deg ?? 0 });
  // 傾けたブースの SVG の transform 属性・HTML の style
  const tiltAttr = (r) => (r.deg ? ` transform="rotate(${r.deg} ${r1(r.x + r.w / 2)} ${r1(r.y + r.h / 2)})"` : "");
  const tiltCss = (r) => (r.deg ? `;transform:rotate(${r.deg}deg)` : "");
  const INSET = 2.5; // 売り場・設備の四角を少し縮めて、となりとの間を空ける
  // ブース名が出る拡大率（NAMED 以上）では、通路を狭めてその分ブースを大きくする（番号だけのあいだは元の大きさ）。
  // どのブースも同じ大きさ（縦横とも GROW ずつ大きく）にそろえる。広げるのは通路に面した辺だけで、となりのブースとくっついている辺は広げない
  // （両側が通路なら右・下へ。半分ずつにすると、片側だけ広げるとなりのブースと端がずれる。26 と 27 など）。広げたあとに、向かいとの間が AISLE より狭くなるところがあれば警告する（データの配置を直す）
  const GROW = 12; // 縦横それぞれ大きくする量（マップの単位）
  const AISLE = 16; // 広げても残したい通路の幅
  const grownCache = new WeakMap(); // フロアごとに1回だけ計算する（警告も1回だけ）
  function grownOf(f) {
    if (grownCache.has(f)) return grownCache.get(f);
    const [vx, vy, vw, vh] = f.view;
    const tiles = Object.entries(f.booths).map(([no, v]) => ({ no, ...cellOf(f, v) }));
    const overlapY = (a, b) => a.y < b.y + b.h && a.y + a.h > b.y;
    const overlapX = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x;
    // その辺のすぐ向こうに、となりのブースがくっついているか
    const joined = (t, side) =>
      tiles.some((o) => {
        if (o === t) return false;
        if (side === "l") return overlapY(t, o) && t.x - (o.x + o.w) >= 0 && t.x - (o.x + o.w) < AISLE;
        if (side === "r") return overlapY(t, o) && o.x - (t.x + t.w) >= 0 && o.x - (t.x + t.w) < AISLE;
        if (side === "t") return overlapX(t, o) && t.y - (o.y + o.h) >= 0 && t.y - (o.y + o.h) < AISLE;
        return overlapX(t, o) && o.y - (t.y + t.h) >= 0 && o.y - (t.y + t.h) < AISLE;
      });
    const split = (a, b) => (b ? [0, GROW] : a ? [GROW, 0] : [0, 0]);
    const big = new Map(
      tiles.map((t) => {
        // 傾けたブースと、一覧に無いブース（マップだけ先に発表されたとき。番号だけを出す）は大きくしない
        if (t.deg || !boothBy.has(t.no)) return [t.no, { x: t.x, y: t.y, w: t.w, h: t.h, deg: t.deg }];
        const [l, r] = split(!joined(t, "l"), !joined(t, "r"));
        const [tp, bt] = split(!joined(t, "t"), !joined(t, "b"));
        return [t.no, { x: t.x - l, y: t.y - tp, w: t.w + l + r, h: t.h + tp + bt }];
      })
    );
    // 広げたブースどうし・売り場・マップの端との間が狭すぎないか（通路側の辺だけ。くっついている辺は元のすき間のまま）
    const walls = f.areas.filter((a) => a.kind !== "text").map((a) => ({ x: a.x + INSET, y: a.y + INSET, w: a.w - INSET * 2, h: a.h - INSET * 2 }));
    const near = (a, b) => overlapX(a, b) || overlapY(a, b);
    const gapOf = (a, b) => Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), b.y - (a.y + a.h), a.y - (b.y + b.h));
    if (DEV) for (const [no, g] of big) {
      const t = tiles.find((x) => x.no === no);
      const edge = Math.min(g.x - vx, vx + vw - g.x - g.w, g.y - vy, vy + vh - g.y - g.h);
      if (edge < AISLE / 2) console.warn(`[map] ブース ${no} を大きくすると、マップの端に近すぎます（${r1(edge)}）`);
      for (const [no2, g2] of big) {
        if (no2 <= no) continue;
        const t2 = tiles.find((x) => x.no === no2);
        if (near(g, g2) && gapOf(t, t2) >= AISLE && gapOf(g, g2) < AISLE) console.warn(`[map] ブース ${no} と ${no2} の間の通路が狭すぎます（${r1(gapOf(g, g2))}）`);
      }
      for (const w of walls) if (near(g, w) && gapOf(g, w) < AISLE / 2) console.warn(`[map] ブース ${no} を大きくすると、売り場に近すぎます（${r1(gapOf(g, w))}）`);
    }
    grownCache.set(f, big);
    return big;
  }
  // マップを右へ90度ずつ回す（rot は回した回数。0〜3）。絵を回すのではなく、データの座標を回してから描くので、文字は立ったまま。
  // 大きくしたブース（grownOf）は回す前のもので計算して一緒に回す（広げる向きが変わらないように）。
  // 横に長かった売り場が縦長になり、名前が横書きで収まらないとき（エスカレーターなど）は縦書きにする（vert）
  // 二本指で回した角度は rot×90 + tilt。tilt（度、右回り）は 90度ずつに入らない残りで、絵（.plate）ごと傾けるので文字も傾く。
  // 45度を超えたら rot を1つ進めて描き直す（文字がその向きで立ち直る。twist）
  let rot = 0;
  let tilt = 0;
  const turnedCache = new WeakMap();
  const ARROWS = "↑→↓←"; // 右へ90度ずつ回した順
  function turned(f, q) {
    if (!q) return f;
    const all = turnedCache.get(f) ?? [];
    turnedCache.set(f, all);
    if (all[q]) return all[q];
    let view = f.view;
    let [tw, th] = tileOf(f);
    let booths = Object.entries(f.booths).map(([no, v]) => [no, cellOf(f, v)]);
    let big = [...grownOf(f)];
    let areas = f.areas.map((a) => ({ ...a, lx: a.x + a.w / 2, ly: a.labelY ?? a.y + a.h / 2 }));
    let lines = f.lines ?? [];
    // 画像は四角を回し、絵は元の向きの大きさ（iw・ih）のまま、四角の中心で q×90 度回して描く
    let images = (f.images ?? []).map((im) => ({ ...im, iw: im.w, ih: im.h, turn: q * 90 }));
    for (let i = 0; i < q; i++) {
      const [vx, vy, vw, vh] = view;
      const rect = (r) => ({ ...r, x: vx + vy + vh - r.y - r.h, y: vy + r.x - vx, w: r.h, h: r.w });
      booths = booths.map(([no, r]) => [no, rect(r)]);
      big = big.map(([no, r]) => [no, rect(r)]);
      areas = areas.map((a) => ({ ...rect(a), lx: vx + vy + vh - a.ly, ly: vy + a.lx - vx }));
      lines = lines.map((l) => ({ ...l, points: l.points.map(([x, y]) => [vx + vy + vh - y, vy + x - vx]) }));
      images = images.map(rect);      view = [vx, vy, vh, vw];
      [tw, th] = [th, tw];
    }
    const [vx, vy, vw, vh] = view;
    areas = areas.map(({ lx, ly, ...a }) => {
      const size = a.size ?? 15;
      // 矢印はマップと一緒に向きを変える
      let lines = (a.label ?? []).map((t) => [...t].map((c) => (ARROWS.includes(c) ? ARROWS[(ARROWS.indexOf(c) + q) % 4] : c)).join(""));
      // 見えている部分（表示範囲の外まで続く区画は、その内側）に横書きで収まるか
      const w = Math.min(a.x + a.w - INSET, vx + vw) - Math.max(a.x + INSET, vx);
      const h = Math.min(a.y + a.h - INSET, vy + vh) - Math.max(a.y + INSET, vy);
      const fits = Math.max(0, ...lines.map((t) => [...t].length)) * size <= w && lines.length * size * 1.2 <= h;
      let vert = false;
      if (q % 2 && !fits) {
        // 1文字ずつの行（縦に並べた出入口など）は1行の横書きに、それ以外は縦書きにする
        if (lines.every((t) => [...t].length === 1)) lines = [lines.join("")];
        else vert = true;
      }
      return { ...a, label: lines, labelX: lx, labelY: ly, vert };
    });
    const t = { ...f, view, tile: [tw, th], booths: Object.fromEntries(booths.map(([no, r]) => [no, [r.x, r.y, r.w, r.h, r.deg]])), areas, lines, images };
    grownCache.set(t, new Map(big));
    all[q] = t;
    return t;
  }
  let shown = floor; // 描いているフロア（floor を rot だけ回したもの）
  // 3点 A・B・C を通る円弧（A から B を通って C まで）の SVG の d。3点が一直線なら折れ線。
  // 向き（sweep）は A→B→C が時計回りかどうか、大きい弧か（large）は円の中心が弦 AC から見て B と同じ側かどうか。
  // tools/map-editor.html にも同じものがある
  function arcPath([[ax, ay], [bx, by], [cx, cy]], closed, f = (v) => v) {
    const z = closed ? "Z" : "";
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-9) return `M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}L${f(cx)} ${f(cy)}${z}`;
    const [a2, b2, c2] = [ax * ax + ay * ay, bx * bx + by * by, cx * cx + cy * cy];
    const ux = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d;
    const uy = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
    const r = Math.hypot(ax - ux, ay - uy);
    const side = (x, y) => Math.sign((cx - ax) * (y - ay) - (cy - ay) * (x - ax));
    const sweep = side(bx, by) < 0 ? 1 : 0;
    const large = side(ux, uy) === side(bx, by) ? 1 : 0;
    return `M${f(ax)} ${f(ay)}A${f(r)} ${f(r)} 0 ${large} ${sweep} ${f(cx)} ${f(cy)}${z}`;
  }
  function mapSvg(f) {
    const [vx, vy, vw, vh] = f.view;
    const big = grownOf(f);
    const area = (a) => {
      const x = a.x + INSET;
      const y = a.y + INSET;
      const w = a.w - INSET * 2;
      const h = a.h - INSET * 2;
      const lines = a.label ?? [];
      const size = a.size ?? 15;
      // labelY：文字の中心の高さ（区画が表示範囲の外まで続くとき、見えている部分に文字を置く）。labelX・vert はマップを回したとき（turned）
      const cx = a.labelX ?? x + w / 2;
      const cy = a.labelY ?? y + h / 2;
      const top = cy - ((lines.length - 1) * size * 1.2) / 2;
      // color：文字の色（CSS の色。クラスより強い style で塗る）
      const fill = a.color ? ` style="fill:${esc(a.color)}"` : "";
      const text = (t, tx, ty, attr = "") => `<text x="${r1(tx)}" y="${r1(ty)}" dy=".36em" font-size="${size}"${fill}${attr}>${esc(t)}</text>`;
      // 縦書き：行を右から左へ並べ、1文字ずつ下へ置く。長音などは90度回す
      const vert = () =>
        lines.flatMap((t, i) =>
          [...t].map((c, j, cs) => {
            const tx = cx + ((lines.length - 1) / 2 - i) * size * 1.2;
            const ty = cy + (j - (cs.length - 1) / 2) * size * 1.05;
            return text(c, tx, ty, /[ー－〜～（）()「」]/.test(c) ? ` transform="rotate(90 ${r1(tx)} ${r1(ty)})"` : "");
          })
        );
      const spot = a.spot && M.spots[a.spot];
      // 名前のない帯やパネルも押せるが、Tab では止まらない（同じ説明に何度も止まらないように）
      const attrs = spot
        ? ` data-pick="${esc(a.spot)}"${lines.length ? ` tabindex="0" role="button" aria-label="${esc(spot.title)}"` : ""}`
        : ' aria-hidden="true"';
      return `<g class="area area--${a.kind}${spot ? " is-link" : ""}${spot?.booths?.some((no) => boothBy.has(no)) ? " has-booths" : ""}"${attrs}>
        <rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(Math.min(10, h / 3))}"/>
        ${(a.vert ? vert() : lines.map((t, i) => text(t, cx, top + i * size * 1.2))).join("")}
      </g>`;
    };
    const tile = ([no, v]) => {
      const c = cellOf(f, v);
      const { x, y, w: tw, h: th } = c;
      const b = boothBy.get(no);
      const g = big.get(no);
      // 元の大きさの四角と、ブース名が出るときの大きい四角（map.css で入れ替える）。
      // 一覧に無いブース（is-bare）は、拡大しても番号だけを出したままにし、押せない（移る先のカードが無いため）
      const attrs = b
        ? ` data-pick="${esc(no)}" tabindex="0" role="button" aria-label="${esc(`${C.TEXT.boothName(no)}：${b.name}`)}"`
        : ` role="img" aria-label="${esc(C.TEXT.boothName(no))}"`;
      return `<g class="tile theme-${info.get(no)?.theme ?? "pink"}${b ? "" : " is-bare"}"${attrs}${tiltAttr(c)}>
        <rect class="tile__box" x="${x}" y="${y}" width="${tw}" height="${th}" rx="8"/>
        <rect class="tile__big" x="${r1(g.x)}" y="${r1(g.y)}" width="${r1(g.w)}" height="${r1(g.h)}" rx="8"/>
        <text x="${r1(x + tw / 2)}" y="${r1(y + th / 2)}" dy=".36em" font-size="${r1(Math.min(th * 0.55, tw * 0.48))}">${esc(no)}</text>
      </g>`;
    };
    // 壁（データの lines）。points を順に結ぶ。closed なら最後の点から最初の点へも結ぶ。太さは width（マップの単位、省略時は5）。
    // arc なら、3つの点（始点・通る点・終点）を通る円弧にする。ふつうは売り場の上、under なら売り場の下に描く。accent はピンク（画像の拡大した部分を示す枠や線）。
    // color は線の色、fill は閉じた壁の中の色（CSS の色。クラスより強い style で塗る）
    const line = (l) => {
      const cls = `line${l.accent ? " line--accent" : ""}`;
      const css = [l.color && `stroke:${esc(l.color)}`, l.closed && l.fill && `fill:${esc(l.fill)}`].filter(Boolean).join(";");
      const fill = css ? ` style="${css}"` : "";
      if (l.arc && l.points.length === 3) return `<path class="${cls}" d="${arcPath(l.points, l.closed, r1)}" stroke-width="${l.width ?? 5}"${fill} aria-hidden="true"/>`;
      const pts = l.points.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
      return `<${l.closed ? "polygon" : "polyline"} class="${cls}" points="${pts}" stroke-width="${l.width ?? 5}"${fill} aria-hidden="true"/>`;
    };
    // 画像（データの images）。src は website/ からのパス。四角（x・y・w・h）いっぱいに描き、押せない。alt があれば読み上げる。
    // ふつうは売り場の上・壁の下、under なら売り場の下に描く。turn・iw・ih はマップを回したとき（turned）
    const image = (im) => {
      const w = im.iw ?? im.w;
      const h = im.ih ?? im.h;
      const cx = im.x + im.w / 2;
      const cy = im.y + im.h / 2;
      const turn = im.turn ? ` transform="rotate(${im.turn} ${r1(cx)} ${r1(cy)})"` : "";
      const label = im.alt ? ` role="img" aria-label="${esc(im.alt)}"` : ' aria-hidden="true"';
      return `<image class="image" href="../${esc(im.src)}" x="${r1(cx - w / 2)}" y="${r1(cy - h / 2)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none"${turn}${label}/>`;
    };
    // 大きさは sizeMap が枠に合わせて入れる（width・height を書くと、その大きさが列の最小幅になって画面からはみ出す）
    return `<svg class="svg" viewBox="${f.view.join(" ")}" width="0" height="0" role="group" aria-label="${esc(`${f.label}${f.sub ? `（${f.sub}）` : ""}の会場マップ`)}">
      <defs>
        <pattern id="stripe" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" class="svg__stripe-bg"/><rect width="5" height="12" class="svg__stripe"/></pattern>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="10" height="10" class="svg__hatch-bg"/><rect width="2" height="10" class="svg__hatch"/></pattern>
        <linearGradient id="picked" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="svg__picked-a"/><stop offset="1" class="svg__picked-b"/></linearGradient>
        <linearGradient id="pickedOrange" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="svg__picked-orange-a"/><stop offset="1" class="svg__picked-orange-b"/></linearGradient>
        <filter id="darkImg" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.494 -1.230 -0.124 0 0.86  -0.366 -0.370 -0.124 0 0.86  -0.366 -1.230 0.736 0 0.86  0 0 0 1 0"/></filter>
      </defs>
      <rect class="svg__base" x="${vx}" y="${vy}" width="${vw}" height="${vh}"${f.bg ? ` style="fill:${esc(f.bg)}"` : ""}/>
      ${(f.images ?? []).filter((im) => im.under).map(image).join("")}
      ${(f.lines ?? []).filter((l) => l.under).map(line).join("")}
      ${f.areas.map(area).join("")}
      ${(f.images ?? []).filter((im) => !im.under).map(image).join("")}
      ${(f.lines ?? []).filter((l) => !l.under).map(line).join("")}      ${Object.entries(f.booths).map(tile).join("")}
    </svg>`;
  }

  // 拡大したときにブースの上に出す中身（一覧のカードを縮めたもの）。位置と大きさはマップに対する割合で置くので、拡大縮小に合わせて動く。
  // ガチャコーナーのように中にブースがある売り場は、売り場を縦に等分して並べる
  // 中身の見出しのブース名は「株式会社」などを省き、四角の幅にできるだけ収まる文字の大きさにする（--hk はマップの1単位あたりの文字の px）
  const miniName = (name) => name.replace(/株式会社|有限会社|[（(]株[)）]/g, "").trim();
  const headK = (no, name, w) => r1(Math.min(7.5, (w - 6) / ([...name].length + [...no].length * 0.7 + 0.5)));
  // 中くらいの拡大で、ブースの上に出す番号とブース名（押せるのは下のブースの絵。名前は2行まで、長い名前は文字を小さくして収める）
  // 置くのは、通路を狭めて大きくしたブースの四角（grownOf）
  function labelsHtml(f) {
    const [vx, vy, vw, vh] = f.view;
    const big = grownOf(f);
    const pct = (v, all) => `${r1((v / all) * 1000) / 10}%`;
    return Object.keys(f.booths)
      .map((no) => {
        const g = big.get(no);
        const { x, y, w: tw, h: th } = g;
        const b = boothBy.get(no);
        if (!b) return "";
        const name = miniName(b.short ?? b.name);
        // 名前の文字の大きさ（マップの単位）：2行に収まる大きさ。小さくしすぎると読めないので下限を置き、それでも入らない分は見切れる
        const k = r1(Math.max(9, Math.min(th * 0.2, (2 * (tw - 8)) / [...name].length)));
        return `<div class="label theme-${info.get(no).theme}" data-pick="${esc(no)}" style="left:${pct(x - vx, vw)};top:${pct(y - vy, vh)};width:${pct(tw, vw)};height:${pct(th, vh)};--nk:${k};--th:${th}${tiltCss(g)}">
          <b class="label__no">${esc(no)}</b><span class="label__name">${esc(name)}</span>
        </div>`;
      })
      .join("");
  }

  function minisHtml(f) {
    const [vx, vy, vw, vh] = f.view;
    const box = (no, x, y, w, h, deg = 0) => {
      const b = boothBy.get(no);
      if (!b) return "";
      const gs = goodsAt.get(b.no) ?? [];
      // 四角に入るのは4品まで。品名は改行せず、はみ出した分は見切れる。価格は次の行に出す
      const li = (name, price = "", cls = "") => `<li${cls ? ` class="${cls}"` : ""}><span>${esc(name)}</span>${price}</li>`;
      const rows = [
        ...gs.filter(onSale).map((g) => li(short(g.name), g.price == null ? "" : `<b>${esc(g.unit ?? "")}${yen(g.price)}</b>`)),
        ...(b.more ?? []).map((t) => li(t)),
        ...[...gs.filter((g) => !onSale(g)).map((g) => short(g.name)), ...(b.shows ?? [])].map((t) => li(t, "", "theme-violet")),
        ...(b.gifts ?? []).map((t) => li(t, "", "theme-orange")),
      ].slice(0, 4);
      const pct = (v, o, all) => `${r1(((v - o) / all) * 1000) / 10}%`;
      return `<div class="mini theme-${info.get(no).theme}" data-pick="${esc(no)}" style="left:${pct(x, vx, vw)};top:${pct(y, vy, vh)};width:${pct(w + vx, vx, vw)};height:${pct(h + vy, vy, vh)}${tiltCss({ deg })}">
        <p class="mini__head" style="--hk:${headK(boothLabel(b), miniName(b.short ?? b.name), w)}"><span class="mini__no">${esc(boothLabel(b))}</span><span class="mini__name">${esc(miniName(b.short ?? b.name))}</span></p>
        <ul class="mini__items">${rows.join("")}</ul>
      </div>`;
    };
    const big = grownOf(f);
    const tiles = Object.keys(f.booths).map((no) => {
      const { x, y, w, h, deg } = big.get(no);
      return box(no, x, y, w, h, deg);
    });
    const inAreas = f.areas
      .filter((a) => a.label && M.spots[a.spot]?.booths)
      .flatMap((a) => {
        const nos = M.spots[a.spot].booths;
        const h = (a.h - INSET * 2) / nos.length;
        return nos.map((no, i) => box(no, a.x + INSET, a.y + INSET + h * i, a.w - INSET * 2, h));
      });
    return [...tiles, ...inAreas].join("");
  }

  function renderMap() {
    shown = turned(floor, rot);
    markTabs();
    // マップの絵（SVG）と、拡大したときにブースの上に出す中身（HTML）を、同じ大きさの台に重ねる
    // ブースの配置が未発表のフロア（データの pending）は、絵をぼかして前にその文言（「準備中」）を出す（map.css の .is-pending）
    const pending = floor.pending ? `<p class="pending">${esc(floor.pending)}</p>` : "";
    // フロアの地の色（bg）は、マップの台（.map）の地にも使う（map.css）
    if (floor.bg) $map.style.setProperty("--bg", floor.bg);
    else $map.style.removeProperty("--bg");
    const $box = document.createElement("div");
    $box.innerHTML = `<div class="pan"><div class="canvas${pending ? " is-pending" : ""}"><div class="plate">${mapSvg(shown)}<div class="minis" aria-hidden="true">${labelsHtml(shown)}${minisHtml(shown)}</div></div>${pending}</div></div>`;
    // 二本指で回している途中（twist）に描き直すときは、前の絵を捨てずに隠して残す（指を置いた要素を消すと、その指の touchmove が
    // マップまで届かなくなり、回転が止まる）。指を全部離したら捨てる（dropStash）。新しい絵は先頭に置く（同じ id の模様は先にあるほうが使われる）
    const $old = $map.querySelector(":scope > .pan");
    if ($old && pinch) {
      let $stash = $map.querySelector(":scope > .stash");
      if (!$stash) $stash = $map.appendChild(Object.assign(document.createElement("div"), { className: "stash", hidden: true }));
      $stash.append($old);
    } else {
      $old?.remove();
      dropStash();
    }
    $map.prepend($box.firstElementChild);
    prepareSvgImages($map.firstElementChild);
    sizeMap();
    // 公式の会場マップ（予定のリンクのうち map を書いたもの。catalog.js の officialMaps のうち、このフロアのもの）と画像の出典（images の credit・source）：
    // 左上に「i」だけに畳んで置き、押すと開く（周辺の地図の出典と同じ形）。どちらも無いフロアでは出さない
    const credits = [
      ...C.officialMaps.filter((m) => m.floor === floor.id).map((m) => ({ text: m.label, url: m.url })),
      ...(floor.images ?? []).filter((im) => im.credit).map((im) => ({ text: im.credit, url: im.source })),
    ];
    const $credit = $("credit");
    $credit.hidden = !credits.length;
    $credit.open = false;
    $credit.innerHTML = credits.length
      ? `<summary aria-label="${esc(TEXT.credit)}">i</summary><p>${credits.map((c) => (c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.text)}</a>` : esc(c.text))).join(" / ")}</p>`
      : "";
    markPicked();
    markHits();
  }

  // ---------- 大きさと拡大縮小 ----------
  // マップの枠の大きさは画面の大きさだけで決まり（カレンダーの時間割と同じ）、マップはその枠に収まる大きさを1倍とする。
  // 拡大したら枠の中を縦横にスクロールして見る（列やページは動かない）
  // めいっぱい拡大すると、ブースの上にそのブースの中身（カード）が出る（DETAIL）。そこまで拡大できるよう上限を大きくとる
  const ZOOM = { min: 1, max: 10, step: 1.5 };
  // ブースの表示は3段階：小さいうちは番号だけ、幅が NAMED px 以上で番号とブース名、DETAIL px 以上で中身（品名・価格）
  const NAMED = 44;
  const DETAIL = 140;
  let zoom = 1;
  const clampZoom = (z) => Math.min(ZOOM.max, Math.max(ZOOM.min, z));
  // マップの台（.map）は枠いっぱい（スマホは下のバーの裏まで）に広げ、下の帯（ボタンとタブ）はその上に浮かべる（周辺の地図と同じ）。
  // 帯などで隠れる分は .map の padding にとってあり（map.css）、1倍の大きさ・まん中・右下寄せは、padding の内側（見えている範囲）で決める。
  // padding は大きさが変わったときだけ読む（ピンチのたびに getComputedStyle を呼ばない）
  const pad = { l: 0, t: 0, r: 0, b: 0 };
  const readPad = () => {
    const s = getComputedStyle($map);
    Object.assign(pad, { l: parseFloat(s.paddingLeft) || 0, t: parseFloat(s.paddingTop) || 0, r: parseFloat(s.paddingRight) || 0, b: parseFloat(s.paddingBottom) || 0 });
  };
  const innerW = () => $map.clientWidth - pad.l - pad.r;
  const innerH = () => $map.clientHeight - pad.t - pad.b;
  // 見えている範囲（画面の座標）
  const seenRect = () => {
    const m = $map.getBoundingClientRect();
    return { left: m.left + pad.l, top: m.top + pad.t, width: innerW(), height: innerH() };
  };
  // 帯の高さを .mapbox の --tools-h に入れる（.map の padding-bottom に使う）
  const $tools = document.querySelector(".maptools");
  new ResizeObserver(() => $("mapbox").style.setProperty("--tools-h", `${$tools.offsetHeight}px`)).observe($tools);
  // 傾けたマップがちょうど収まる四角（マップの単位）。90度ずつ回した分は shown.view の縦横に入っている
  const boundOf = () => {
    const [, , vw, vh] = shown.view;
    const c = Math.abs(Math.cos(rad(tilt)));
    const s = Math.abs(Math.sin(rad(tilt)));
    return [vw * c + vh * s, vw * s + vh * c];
  };
  // 1倍は、傾けたマップ全体が見えている範囲に収まる大きさ（回した角度だけで決まり、45度で描き直しても変わらない）
  const fitOf = (w = innerW(), hh = innerH()) => {
    const [bw, bh] = boundOf();
    return Math.min(w / bw, hh / bh);
  };
  let unit = 1; // マップの1単位の、画面での px
  // 拡大率に関係なくマップを動かせるよう、台（.canvas）のまわりに、見えている範囲の SLACK 倍の余白をとってスクロールの範囲にする（.pan）。
  // 端まで動かしても、マップは見えている範囲の (1 - SLACK) だけ残る
  const SLACK = 0.75;
  let liveUnit = 0; // ピンチ・アニメーション中に板（.plate）の大きさを固定するための単位
  const $cv = () => $map.firstElementChild?.firstElementChild; // 台（.pan の中の .canvas）
  // 複雑なSVG画像（wingbay2F.svgなど）は拡大時の回転で毎フレーム再ラスタライズされて重いため、
  // 初回に裏で軽量ビットマップ（blob URL）を用意しておき、ピンチ・アニメーション中だけ差し替え、静止時は元のベクターSVGで高画質表示を保つ
  const rasterUrl = new Map();
  const rasterLoading = new Set();
  function prepareSvgImages($root) {
    if (location.protocol === "file:") return;
    for (const el of $root.querySelectorAll("image.image")) {
      const href = el.getAttribute("href");
      if (!href || !/\.svg(\?|$)/i.test(href)) continue;
      el.dataset.svgSrc = href;
      if (liveUnit && rasterUrl.has(href)) el.setAttribute("href", rasterUrl.get(href));
      if (rasterUrl.has(href) || rasterLoading.has(href)) continue;
      rasterLoading.add(href);
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const nw = img.naturalWidth || 1600;
        const nh = img.naturalHeight || 800;
        const cw = Math.min(2048, Math.max(nw, Math.round(nw * 2)));
        const ch = Math.max(1, Math.round((cw * nh) / nw));
        const cv = document.createElement("canvas");
        cv.width = cw;
        cv.height = ch;
        const ctx = cv.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, cw, ch);
        cv.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          rasterUrl.set(href, url);
          if (liveUnit) setSvgRaster(true);
        }, "image/png");
      };
      img.src = href;
    }
  }
  function setSvgRaster(on) {
    for (const el of $map.querySelectorAll("image.image[data-svg-src]")) {
      const src = el.dataset.svgSrc;
      const next = on ? rasterUrl.get(src) ?? src : src;
      if (el.getAttribute("href") !== next) el.setAttribute("href", next);
    }
  }
  function sizeMap(w = innerW(), hh = innerH()) {
    const $pan = $map.firstElementChild;
    if (!$pan) return;
    const $canvas = $pan.firstElementChild;
    const [, , vw, vh] = shown.view;
    const [bw, bh] = boundOf();
    const u = (unit = fitOf(w, hh) * zoom);
    const mx = w * SLACK;
    const my = hh * SLACK;
    // 枠の大きさが変わって余白が変わった分は、スクロールで打ち消す（マップが画面の上で動かないように。描いたばかりの台は前の値が無い）
    const ox = parseFloat($canvas.style.left);
    const oy = parseFloat($canvas.style.top);
    $pan.style.width = `${bw * u + mx * 2}px`;
    $pan.style.height = `${bh * u + my * 2}px`;
    $canvas.style.left = `${mx}px`;
    $canvas.style.top = `${my}px`;
    $canvas.style.width = `${bw * u}px`;
    $canvas.style.height = `${bh * u}px`;
    if (ox >= 0 && ox !== mx) $map.scrollLeft += mx - ox;
    if (oy >= 0 && oy !== my) $map.scrollTop += my - oy;
    // 二本指で動かしている途中（pinch）は、板（.plate）の大きさと --u を指を置いたときの値（pu）のまま変えず、transform の scale で合わせる
    // （大きさや --u を毎回変えると、全部のブースの文字を組み直して重い）。指を離したら（endPinch → setZoom）本当の大きさで描き直す
    const pu = liveUnit || u;
    const $plate = $canvas.firstElementChild;
    $plate.style.width = `${vw * pu}px`;
    $plate.style.height = `${vh * pu}px`;
    $plate.style.left = `${(bw * u - vw * pu) / 2}px`;
    $plate.style.top = `${(bh * u - vh * pu) / 2}px`;
    $plate.style.transform = [tilt && `rotate(${tilt}deg)`, pu !== u && `scale(${u / pu})`].filter(Boolean).join(" ");
    if ($map.style.getPropertyValue("--u") !== String(pu)) $map.style.setProperty("--u", pu);
    // ピンチ・アニメーション中は詳細段階を切り替えない（content-visibility 切り替えによるスパイクを防ぎ、完了時にフェードで切り替える）
    if (!liveUnit) {
      const tilePx = u * tileOf(floor)[0];
      $map.classList.toggle("is-detail", tilePx >= DETAIL);
      $map.classList.toggle("is-named", tilePx >= NAMED && tilePx < DETAIL);
    }
  }
  const markZoomBtns = () =>
    $("zoom")
      .querySelectorAll("[data-zoom]")
      .forEach((b) => (b.disabled = b.dataset.zoom === "in" ? zoom >= ZOOM.max : b.dataset.zoom === "out" && zoom <= ZOOM.min)); // 「全体」はいつでも押せる（位置・回転を戻す）
  // (ax, ay)（枠の左上からの位置）の下にある内容が動かないように、スクロールを直す。
  // まわりの余白（.pan）も含めて、スクロールの中でのマップの左上の位置で合わせる
  function setZoom(z, ax, ay) {
    anchored = false;
    ax ??= pad.l + innerW() / 2;
    ay ??= pad.t + innerH() / 2;
    const k = clampZoom(z) / zoom;
    zoom = clampZoom(z);
    const at = () => {
      const r = $cv().getBoundingClientRect();
      const m = $map.getBoundingClientRect();
      return [r.left - m.left + $map.scrollLeft, r.top - m.top + $map.scrollTop]; // スクロールの中でのマップの左上
    };
    const [x0, y0] = at();
    const px = $map.scrollLeft + ax - x0; // マップの中での、枠の (ax, ay) の位置
    const py = $map.scrollTop + ay - y0;
    sizeMap();
    const [x1, y1] = at();
    $map.scrollLeft = x1 + px * k - ax;
    $map.scrollTop = y1 + py * k - ay;
    markZoomBtns();
  }
  // 画面の位置とマップの位置の変換。マップの位置は、回す前のフロア（floor.view）のまん中からの位置（マップの単位）で表す（回しても変わらない）。
  // 画面では、台（.canvas）のまん中から、rot×90 + tilt 度回して unit 倍したところにある
  const canvasMid = () => {
    const r = $cv().getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const toMap = (sx, sy) => {
    const [cx, cy] = canvasMid();
    return spin([(sx - cx) / unit, (sy - cy) / unit], -(rot * 90 + tilt));
  };
  const toScreen = (p) => {
    const [cx, cy] = canvasMid();
    const [dx, dy] = spin(p, rot * 90 + tilt);
    return [cx + dx * unit, cy + dy * unit];
  };
  // マップの位置 p を画面の (sx, sy) に出すスクロールの位置
  const scrollFor = (p, sx, sy) => {
    const [x, y] = toScreen(p);
    return { left: $map.scrollLeft + x - sx, top: $map.scrollTop + y - sy };
  };
  const seenMid = () => {
    const m = seenRect();
    return [m.left + m.width / 2, m.top + m.height / 2];
  };
  // 枠の中で、マップ上の点 (x, y)（今描いている shown.view の座標）をまん中に出す
  function centerOn([x, y], smooth = false) {
    const [vx, vy, vw, vh] = shown.view;
    const p = spin([x - vx - vw / 2, y - vy - vh / 2], -rot * 90);
    anchored = false;
    $map.scrollTo({ ...scrollFor(p, ...seenMid()), behavior: smooth ? behavior : "auto" });
  }
  // 回した角度を deg（rot×90 + tilt）にする。90度ずつの分が45度を超えて変わったら描き直す。
  // 45度の前後で指がふらついても描き直しをくり返さないよう、変えるのは TWIST 度を超えたときだけ
  const TWIST = 48;
  function twist(deg) {
    let t = deg - rot * 90;
    t -= Math.round(t / 360) * 360; // -180〜180
    if (Math.abs(t) > TWIST) {
      const q = Math.round(deg / 90);
      rot = ((q % 4) + 4) % 4;
      t = deg - q * 90;
      tilt = t;
      renderMap();
      return;
    }
    tilt = t;
  }
  // 開いたときは、どの画面でも全体をまん中に出す。
  // 開いたときの向き：フロアのデータの turn（右へ90度回す回数。ウイングベイは物販エリアを上にする）。そのうえで、見えている範囲が横長ならマップも横長、
  // 縦長なら縦長になるよう、必要ならもう90度回す（利用者が回した向きは、フロアを開き直すか「全体」を押すまで保つ）
  const wantRot = () => {
    const [, , vw, vh] = floor.view;
    return ((floor.turn ?? 0) + (innerW() >= innerH() === vw >= vh ? 0 : 1)) % 4;
  };
  function autoRot() {
    const want = wantRot();
    if (rot === want) return;
    rot = want;
    renderMap();
  }
  function initialZoom() {
    if (!$map.clientWidth) return void (inited = false); // 隠しているあいだは、見せたとき（show）にする
    readPad();
    autoRot();
    zoom = 1;
    setZoom(1);
    centerMid();
    anchored = true;
  }
  // 開いたときのまん中寄せは、利用者がマップを動かすまで保つ（開いた直後に枠の大きさが変わると、まん中からずれるため）
  let anchored = false;
  // マップ全体を、見えている範囲のまん中に置く（開いたとき・「全体」）
  const centerMid = () => {
    const [vx, vy, vw, vh] = shown.view;
    centerOn([vx + vw / 2, vy + vh / 2]);
  };
  const keepMid = () => {
    if (!anchored) return;
    centerMid();
    anchored = true;
  };
  // 画面の大きさが変わったら（端末を回したときなど）、枠に合わせて描き直す
  new ResizeObserver(() => {
    if (!$map.clientWidth) return; // 大きさが0のあいだは測らない
    readPad();
    if (!inited) return show(); // 大きさが0で読み込まれたときは、大きさが決まってから初めの拡大をする
    sizeMap();
    keepMid();
  }).observe($map);

  // 二本指で拡大縮小（カレンダーの時間割と同じ操作）と回転。
  // ピンチ中は台・スクロール位置を触らず板（.plate）の transform（translate3d + rotate + scale）だけでGPU合成し、指を離したときにサイズとスクロールを確定する。
  // 回転は、拡大縮小のつもりで指の角度が少しずれても回らないよう、指の向きが SNAP 度変わってから始める（始めたらその角度から指に合わせる）
  const SNAP = 12;
  let pinch = null;
  // このマップの上で始まった指だけ（ev.touches は画面全体の指。一覧の指を数えると、別の列の指でピンチになってしまう）
  const mine = (ev) => [...ev.touches].filter((t) => $map.contains(t.target));
  const spread = (t) => ({
    d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY),
    a: (Math.atan2(t[1].clientY - t[0].clientY, t[1].clientX - t[0].clientX) * 180) / Math.PI,
    x: (t[0].clientX + t[1].clientX) / 2,
    y: (t[0].clientY + t[1].clientY) / 2,
  });
  // 指の向きの変化（度。-180〜180）
  const turnOf = (a, b) => ((((b - a) % 360) + 540) % 360) - 180;
  // マップ座標 p を画面座標 (sx, sy) に合わせるための板の transform を適用する（レイアウト・スクロールに触れない）
  const placePlate = (p, sx, sy, u, cx, cy) => {
    const [dx, dy] = spin(p, rot * 90 + tilt);
    const tx = sx - dx * u - cx;
    const ty = sy - dy * u - cy;
    $cv().firstElementChild.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${tilt}deg) scale(${u / liveUnit})`;
  };
  const paintPinch = () => {
    if (!pinch) return;
    pinch.raf = 0;
    const s = pinch.last;
    if (pinch.s.d < 20) return;
    if (pinch.a0 == null && Math.abs(turnOf(pinch.s.a, s.a)) >= SNAP) pinch.a0 = s.a;
    const prevRot = rot;
    if (pinch.a0 != null) twist(pinch.deg + turnOf(pinch.a0, s.a));
    zoom = clampZoom((pinch.unit * s.d) / pinch.s.d / fitOf());
    const u = (unit = fitOf() * zoom);
    if (rot !== prevRot) [pinch.cx, pinch.cy] = canvasMid(); // 90度またぎで描き直した直後だけ基準中心を取り直す
    placePlate(pinch.p, s.x, s.y, u, pinch.cx, pinch.cy);
  };
  $map.addEventListener(
    "touchstart",
    (ev) => {
      if (mine(ev).length !== 2 || turning) return;
      drag = null; // 1本指の移動から、ピンチに切り替える
      anchored = false;
      stopStraight();
      const s = spread(mine(ev));
      const [cx, cy] = canvasMid();
      liveUnit = unit;
      // 指の間にあるマップの位置・そのときの大きさ・角度・板の中心の画面座標
      pinch = { s, last: s, p: toMap(s.x, s.y), unit, deg: rot * 90 + tilt, a0: null, cx, cy, raf: 0 };
      setSvgRaster(true);
      $map.classList.add("is-pinching");
    },
    { passive: true }
  );
  $map.addEventListener(
    "touchmove",
    (ev) => {
      if (!pinch || mine(ev).length !== 2) return;
      ev.preventDefault();
      pinch.last = spread(mine(ev));
      if (!pinch.raf) pinch.raf = requestAnimationFrame(paintPinch);
    },
    { passive: false }
  );
  const endPinch = (ev) => {
    if (!pinch || mine(ev).length >= 2) return;
    cancelAnimationFrame(pinch.raf);
    const p = pinch;
    pinch = null;
    liveUnit = 0;
    setSvgRaster(false);
    $map.classList.remove("is-pinching");
    sizeMap(); // 板を本当の大きさで描き直し、詳細段階を確定する
    const to = scrollFor(p.p, p.last.x, p.last.y);
    $map.scrollLeft = to.left;
    $map.scrollTop = to.top;
    markZoomBtns();
  };
  $map.addEventListener("touchend", endPinch);
  $map.addEventListener("touchcancel", endPinch);
  // 回している途中に描き直して隠した前の絵（renderMap）は、マップの上の指が無くなったら捨てる
  function dropStash() {
    $map.querySelector(":scope > .stash")?.remove();
  }
  const endTouches = (ev) => {
    if (!mine(ev).length) dropStash();
  };
  $map.addEventListener("touchend", endTouches);
  $map.addEventListener("touchcancel", endTouches);

  // マウスのホイールは Google マップなどと同じく、カーソルの位置を中心に拡大縮小する
  $map.addEventListener(
    "wheel",
    (ev) => {
      if (!ev.deltaY) return;
      ev.preventDefault();
      stopStraight();
      const px = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? $map.clientHeight : 1; // 行・ページ単位の届き方を px にそろえる
      const m = $map.getBoundingClientRect();
      setZoom(zoom * Math.exp(-ev.deltaY * px * 0.0015), ev.clientX - m.left, ev.clientY - m.top); // マウスの1目盛り（約100px）で約1.16倍
    },
    { passive: false }
  );

  // 押したまま（タッチは1本指で）動かすと移動する。ブラウザのスクロールに任せると、動き始めの向きで縦か横に固定されて斜めに動かないので、自前で動かす。
  // 動かさずに離したときだけ、ブースを押したことにする。離す直前まで動かしていたら、その速さで少し流れる（慣性）。
  let drag = null;
  let glide = 0;
  const panBy = (dx, dy) => {
    anchored = false;
    $map.scrollLeft -= dx;
    $map.scrollTop -= dy;
  };
  const coast = (vx, vy) => {
    let prev = performance.now();
    const step = (now) => {
      const dt = Math.min(32, now - prev);
      prev = now;
      panBy(vx * dt, vy * dt);
      const f = Math.pow(0.995, dt); // 約1秒で止まる
      vx *= f;
      vy *= f;
      if (Math.hypot(vx, vy) > 0.02) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  };
  $map.addEventListener("pointerdown", (ev) => {
    cancelAnimationFrame(glide);
    stopStraight(); // 「全体」・傾きを戻している途中なら止める
    // 2本目の指（ピンチ）が来たら、移動はやめる
    if (ev.pointerType === "mouse" ? ev.button !== 0 : !ev.isPrimary) {
      drag = null;
      return;
    }
    if (ev.pointerType === "mouse") ev.preventDefault(); // 文字の選択や画像のドラッグを始めない
    const p = { x: ev.clientX, y: ev.clientY };
    drag = { id: ev.pointerId, start: p, x: p.x, y: p.y, t: ev.timeStamp, vx: 0, vy: 0, moved: false, slop: ev.pointerType === "mouse" ? 4 : 8 };
  });
  $map.addEventListener("pointermove", (ev) => {
    if (!drag || ev.pointerId !== drag.id || pinch) return;
    // 少しの手ぶれは押しただけのまま。動かしたと決まってから掴む（先に掴むと、クリックがブースに届かない）
    if (!drag.moved) {
      if (Math.hypot(ev.clientX - drag.start.x, ev.clientY - drag.start.y) < drag.slop) return;
      drag.moved = true;
      $map.setPointerCapture(ev.pointerId);
      $map.classList.add("is-dragging");
    }
    const dx = ev.clientX - drag.x;
    const dy = ev.clientY - drag.y;
    const dt = ev.timeStamp - drag.t;
    if (dt > 0) {
      drag.vx = 0.8 * drag.vx + 0.2 * (dx / dt);
      drag.vy = 0.8 * drag.vy + 0.2 * (dy / dt);
    }
    drag.x = ev.clientX;
    drag.y = ev.clientY;
    drag.t = ev.timeStamp;
    panBy(dx, dy);
  });
  const endDrag = (ev) => {
    if (!drag || ev.pointerId !== drag.id) return;
    if (drag.moved) {
      if ($map.hasPointerCapture(ev.pointerId)) $map.releasePointerCapture(ev.pointerId);
      $map.classList.remove("is-dragging");
      // 動かしたあとのクリックは、ブースを押したことにしない（クリックは離した直後に同じ流れで届くので、次の順番で外す）
      $map.addEventListener("click", stopClick, true);
      setTimeout(() => $map.removeEventListener("click", stopClick, true), 0);
      if (ev.type === "pointerup" && ev.timeStamp - drag.t < 80) coast(drag.vx, drag.vy);
    }
    drag = null;
  };
  const stopClick = (e) => e.stopPropagation();
  $map.addEventListener("pointerup", endDrag);
  $map.addEventListener("pointercancel", endDrag);

  // ---------- 選択（マップ ⇄ 一覧） ----------
  let picked = null;

  // 選んだブース・売り場をマップで強調する（ガチャコーナーとその中のブースは一緒に）
  function markPicked() {
    const ids = new Set(picked ? [picked, spotOf.get(picked), ...(M.spots[picked]?.booths ?? [])] : []);
    $map.querySelectorAll("[data-pick]").forEach((el) => {
      const on = ids.has(el.dataset.pick);
      el.classList.toggle("is-picked", on);
      if (el.hasAttribute("role")) el.setAttribute("aria-pressed", String(on));
    });
  }

  function pick(id, { toMap = false } = {}) {
    picked = id;
    markPicked();
    if (boothBy.has(id) || id === "official") history.replaceState(null, "", `#booth-${id}`);
    if (toMap) showOnMap(id);
  }

  // マップにあるブース・売り場か（中にブースがある売り場のブースは、その売り場）
  const onMap = (id) => {
    const key = spotOf.get(id) ?? id;
    return M.floors.some((x) => key in x.booths || x.areas.some((a) => a.spot === key));
  };

  // マップへ移る。ほかのフロアのブースならフロアを切り替え、拡大しているときはブースを枠のまん中に出す
  function showOnMap(id) {
    setOsm(false);
    const key = spotOf.get(id) ?? id;
    const f = M.floors.find((x) => key in x.booths || x.areas.some((a) => a.spot === key));
    if (f && f !== floor) {
      floor = f;
      unTilt();
      renderMap();
      initialZoom();
    }
    const pos = shown.booths[key];
    const a = shown.areas.find((x) => x.spot === key && x.label);
    const c = pos && cellOf(shown, pos);
    if (c) centerOn([c.x + c.w / 2, c.y + c.h / 2], true);
    else if (a) centerOn([a.x + a.w / 2, a.y + a.h / 2], true);
  }

  // ---------- しぼり込み・検索の結果 ----------
  // 一覧で見えているカード（goods.js の setHits）。しぼり込み・検索中だけ、マップで当たらなかったところを薄くする
  let hits = new Set();
  let filtering = false;
  function markHits() {
    $map.classList.toggle("is-filtering", filtering);
    $map.querySelectorAll("[data-pick]").forEach((el) => {
      const id = el.dataset.pick;
      el.classList.toggle("is-hit", hits.has(id) || (M.spots[id]?.booths ?? []).some((no) => hits.has(no)));
    });
  }
  function setHits(next, active) {
    hits = next;
    filtering = active;
    markHits();
  }

  // ---------- 固定の文言 ----------
  function renderStatic() {
    $("zoom").innerHTML =
      `<button type="button" class="turn" data-turn aria-label="${esc(TEXT.turn[1])}">${esc(TEXT.turn[0])}</button>` +
      Object.entries(TEXT.zoom)
        .map(([z, [label, aria]]) => `<button type="button" data-zoom="${z}" aria-label="${esc(aria)}">${esc(label)}</button>`)
        .join("");
    const $floors = $("floors");
    $floors.hidden = TABS.length < 2;
    $floors.setAttribute("role", "tablist");
    $floors.setAttribute("aria-label", TEXT.floors);
    $floors.innerHTML = TABS.map(
      (t) =>
        `<button type="button" class="chip tab" role="tab" data-floor="${esc(t.floor)}" aria-selected="${t.floor === floor.id}"><span>${esc(t.label)}</span>${t.sub ? `<small>${esc(t.sub)}</small>` : ""}</button>`
    ).join("");
    setFloorIndex = glassBar($floors, "[data-floor]", (el) => el.click());
  }

  // ---------- 操作 ----------
  // マップのブース・売り場を押すと、一覧のそのカードへ移る（カレンダーの「予定タップで詳細」と同じ。移るのは goods.js）。
  // event のある売り場（主催展示・チ・カ・ホ。グッズにカードがない）は、カレンダーのその予定の会場カードへ移る
  const activate = (el) => {
    pick(el.dataset.pick);
    const ev = C.eventOf(M.spots[el.dataset.pick]);
    if (ev) toCalendar(ev.letter);
    else toGoods(el.dataset.pick);
  };
  $map.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-pick]");
    if (el) activate(el);
  });
  $map.addEventListener("keydown", (ev) => {
    const el = ev.target.closest("[data-pick]");
    if (!el || (ev.key !== "Enter" && ev.key !== " ")) return;
    ev.preventDefault();
    activate(el);
  });
  $("zoom").addEventListener("click", (ev) => {
    if (ev.target.closest("[data-turn]")) return turnMap();
    const el = ev.target.closest("[data-zoom]");
    if (!el) return;
    const z = el.dataset.zoom;
    // 「全体」：回した向き・傾き・拡大・位置を、開いたときの向きの全体表示に戻す
    if (z === "fit") return fitAll();
    setZoom(z === "in" ? zoom * ZOOM.step : zoom / ZOOM.step);
  });
  $("floors").addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-floor]");
    if (!el) return;
    setFloor(el.dataset.floor);
    history.replaceState(null, "", `#map-${osm ? OSM : floor.id}`);
  });
  // 会場のタブとガラスの板を、今のフロア（周辺の地図を出しているときはそのタブ）に合わせる
  function markTabs() {
    const cur = osm ? OSM : floor.id;
    $("floors")
      .querySelectorAll("[data-floor]")
      .forEach((b) => b.setAttribute("aria-selected", b.dataset.floor === cur));
    setFloorIndex(Math.max(0, TABS.findIndex((t) => t.floor === cur)));
  }
  // 周辺の地図（OpenFreeMap のベクタ地図を MapLibre GL で出し、会場にピンを立てる。拡大縮小・移動は地図の中でできる）。会場マップ・操作のボタンの代わりに出す（map.css の .is-osm）。
  // 地図のスタイル・タイル・フォントは Service Worker が見たぶんだけ保存する（sm27-map）ので、一度見た範囲はオフラインでも出る。MapLibre はタブを開いたときに読み込んで地図を作り、読めなければ（保存もなければ）その旨を出す（オンラインに戻ったら作る）。
  // ベクタなので、描く地名を選べる（丁目・条の細かい地名を出さず、Positron を Apple マップ風の配色に変えて、道路名は出さない）。キー不要・無料（出典の表示が条件）
  const MAPLIBRE = {
    js: ["https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.js", "sha512-x8Bt/82VRs91xVTqHDpQ1t8c4qit3QCRbo9BVqnUsyw5yKqzvL4BAgcz7R34BDCiCwx9ypXPTnxPaNnazQz1ag=="],
    css: ["https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.css", "sha512-6AYkNPc8EvA9WwC0CvbRQHWpK1zV1+QeW+lVBfYqN2zTfG9IfWMRMyUDOw6GdF5US0poI/C/pz8tkiL+nfmYHg=="],
    style: "https://tiles.openfreemap.org/styles/positron",
  };
  // パッケージ版（file://）は同梱のファイルを読む（util.js の loadLib）
  const loadMapLibre = () => {
    if (loadMapLibre.p) return loadMapLibre.p;
    TT_UTIL.loadLib("link", ...MAPLIBRE.css).catch(() => {}); // CSS は待たない
    return (loadMapLibre.p = TT_UTIL.loadLib("script", ...MAPLIBRE.js).catch((e) => {
      loadMapLibre.p = null; // 次に開いたときにもう一度読む
      throw e;
    }));
  };
  // 地図の見た目（スタイル）：道路名（「○○通」など）は消し、残る地名は日本語だけにする
  const isDark = () => window.SM27_THEME?.isDark() ?? matchMedia("(prefers-color-scheme: dark)").matches;
  const paintOf = (dark) => (dark ? APPLE_PAINT_DARK : APPLE_PAINT);
  const loadStyle = async () => {
    const dark = isDark();
    const style = await (await fetch(MAPLIBRE.style)).json();
    style.layers = style.layers.filter((l) => !["highway-name-major", "highway-name-minor", "highway-name-path"].includes(l.id));
    // 町名の地名（place）は、区（suburb）だけ残す。「南2条西6丁目」のような丁目・街区（neighbourhood・quarter）は出さない
    const other = style.layers.find((l) => l.id === "label_other");
    if (other) other.filter = ["match", ["get", "class"], ["suburb", "island"], true, false];
    for (const l of style.layers) if (JSON.stringify(l.layout?.["text-field"] ?? "").includes("name:nonlatin")) l.layout["text-field"] = ["coalesce", ["get", "name:ja"], ["get", "name"]];
    // 配色：Positron の灰色を、Apple マップ風（ライト／ダーク）に上書きする
    const table = paintOf(dark);
    for (const l of style.layers) {
      const paint = table[l.id];
      if (paint) l.paint = { ...l.paint, ...paint };
    }
    // 道路番号の看板は、高速道路（E5 など）と1〜2桁の国道（5・12・36 など。日本の OSM では国道が trunk）だけにする。3桁の国道や道道（230・89・9901 など）は出さない
    const shield = style.layers.find((l) => l.id === "highway-shield-non-us");
    if (shield) shield.filter = ["all", shield.filter, ["any", ["==", ["get", "class"], "motorway"], ["all", ["==", ["get", "class"], "trunk"], ["<=", ["get", "ref_length"], 2]]]];
    // 学校・大学の敷地：Positron には無いので、住宅地のすぐ上に面を足す
    const at = style.layers.findIndex((l) => l.id === "landuse_residential") + 1;
    style.layers.splice(at, 0, { id: "landuse_school", type: "fill", source: "openmaptiles", "source-layer": "landuse", filter: ["match", ["get", "class"], ["school", "university", "college", "kindergarten", "education"], true, false], paint: { "fill-color": dark ? "#252734" : "#e9dcc0" } });
    return style;
  };
  // OS のライト／ダーク切り替え時に、生成済みの地図の配色をそのまま差し替える
  function applyOsmTheme(map, dark) {
    if (!map?.isStyleLoaded()) return;
    const table = paintOf(dark);
    for (const [id, paint] of Object.entries(table)) {
      if (!map.getLayer(id)) continue;
      for (const [prop, val] of Object.entries(paint)) map.setPaintProperty(id, prop, val);
    }
    if (map.getLayer("landuse_school")) map.setPaintProperty("landuse_school", "fill-color", dark ? "#252734" : "#e9dcc0");
    if (map.getLayer("chika-area")) map.setPaintProperty("chika-area", "fill-color", dark ? "#4a2d36" : "#f9cdc8");
    if (map.getLayer("chika-line")) map.setPaintProperty("chika-line", "line-color", dark ? "#4a2d36" : "#f9cdc8");
    if (map.getLayer("cache-range")) map.setPaintProperty("cache-range", "line-color", dark ? "#4a5166" : "#bbb");
    if (map.getLayer("rail-jr-dash")) map.setPaintProperty("rail-jr-dash", "line-color", dark ? "#1c2029" : "#fff");
    if (map.getLayer("rail-stations-dot")) map.setPaintProperty("rail-stations-dot", "circle-stroke-color", dark ? "#1c2029" : "#fff");
    if (map.getLayer("rail-stations-name")) {
      map.setPaintProperty("rail-stations-name", "text-color", dark ? "#eef2f7" : "#1f2836");
      map.setPaintProperty("rail-stations-name", "text-halo-color", dark ? "#1c2029" : "#fff");
    }
    if (map.getLayer("rail-name")) map.setPaintProperty("rail-name", "text-halo-color", dark ? "#1c2029" : "#fff");
  }
  addEventListener("sm27-theme", (ev) => lmap && applyOsmTheme(lmap, ev.detail.dark));
  // 高速道路：緑の細い線（Positron の幅は寄ると太すぎるので、拡大率に合わせて細めに）
  const MOTORWAY = { "line-color": "#7cc576", "line-width": ["interpolate", ["linear"], ["zoom"], 6, 0.8, 10, 1.6, 14, 2.8, 18, 5.6] };
  const MOTORWAY_CASING = { "line-color": "#62ad5e", "line-width": ["interpolate", ["linear"], ["zoom"], 6, 1.3, 10, 2.4, 14, 4, 18, 7.6] };
  // 一般道：Positron の幅は細街路も含めて太すぎるので、Apple マップ風に細める
  const ROAD_W = {
    path: { "line-width": ["interpolate", ["linear"], ["zoom"], 13, 0.25, 15, 0.6, 18, 1.8] },
    minor: { "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.3, 13, 0.55, 15, 1.2, 18, 3.8] },
    majorCasing: { "line-width": ["interpolate", ["linear"], ["zoom"], 11, 1.6, 13, 2.3, 15, 3.8, 18, 7.2] },
    majorInner: { "line-width": ["interpolate", ["linear"], ["zoom"], 11, 1.1, 13, 1.7, 15, 3.0, 18, 6.0] },
    majorSubtle: { "line-width": ["interpolate", ["linear"], ["zoom"], 6, 0.4, 10, 0.9, 11, 1.1] },
  };
  const APPLE_PAINT = {
    background: { "background-color": "#f7f4ee" },
    landuse_residential: { "fill-color": "#f5f1ea" },
    park: { "fill-color": "#d5eac6" },
    landcover_wood: { "fill-color": "#cde4bd" },
    water: { "fill-color": "#a6d1f2" },
    waterway: { "line-color": "#a6d1f2" },
    building: { "fill-color": "#f2eee7", "fill-outline-color": "#e8e2d7" },
    road_area_pier: { "fill-color": "#f7f4ee" },
    road_pier: { "line-color": "#f7f4ee" },
    highway_path: { "line-color": "#fff", ...ROAD_W.path },
    highway_minor: { "line-color": "#fff", ...ROAD_W.minor },
    highway_major_casing: { "line-color": "#e2dbcc", ...ROAD_W.majorCasing },
    highway_major_inner: { "line-color": "#fff", ...ROAD_W.majorInner },
    highway_major_subtle: { "line-color": "#fff", ...ROAD_W.majorSubtle },
    highway_motorway_casing: MOTORWAY_CASING,
    highway_motorway_inner: MOTORWAY,
    highway_motorway_subtle: MOTORWAY,
    highway_motorway_bridge_casing: MOTORWAY_CASING,
    highway_motorway_bridge_inner: MOTORWAY,
    tunnel_motorway_casing: { ...MOTORWAY_CASING, "line-color": "#7fbd7a" },
    tunnel_motorway_inner: { ...MOTORWAY, "line-color": "#a8d7a3" },
    railway_transit: { "line-color": "#d9d3c7" },
    railway_transit_dashline: { "line-color": "#fafafa" },
    railway_service: { "line-color": "#d9d3c7" },
    railway_service_dashline: { "line-color": "#fafafa" },
    railway: { "line-color": "#d9d3c7" },
    railway_dashline: { "line-color": "#fafafa" },
    "aeroway-area": { "fill-color": "#ffffff" },
    "aeroway-runway-casing": { "line-color": "#e0e0e0" },
    "aeroway-runway": { "line-color": "#ffffff" },
    "aeroway-taxiway": { "line-color": "#e0e0e0" },
    landcover_ice_shelf: { "fill-color": "#fafafa" },
    landcover_glacier: { "fill-color": "#fafafa" },
    boundary_3: { "line-color": "#c9c1d6" },
    boundary_2: { "line-color": "#c9c1d6" },
    boundary_disputed: { "line-color": "#c9c1d6" },
    waterway_line_label: { "text-color": "#4a86c5", "text-halo-color": "#fff" },
    water_name_point_label: { "text-color": "#4a86c5", "text-halo-color": "#fff" },
    water_name_line_label: { "text-color": "#4a86c5", "text-halo-color": "#fff" },
    airport: { "text-color": "#5b6573", "text-halo-color": "#fff" },
    label_other: { "text-color": "#6f7581", "text-halo-color": "#fff" },
    label_village: { "text-color": "#1f2836", "text-halo-color": "#fff" },
    label_town: { "text-color": "#1f2836", "text-halo-color": "#fff" },
    label_city: { "text-color": "#1f2836", "text-halo-color": "#fff" },
    label_city_capital: { "text-color": "#1f2836", "text-halo-color": "#fff" },
  };
  // Apple マップのダークモード風配色（深いスレート紺の地面・暗い緑の公園・深い青の水・明るい白文字）
  const MOTORWAY_DARK = { ...MOTORWAY, "line-color": "#2e7d53" };
  const MOTORWAY_DARK_CASING = { ...MOTORWAY_CASING, "line-color": "#1d5437" };
  const APPLE_PAINT_DARK = {
    background: { "background-color": "#1c2029" },
    landuse_residential: { "fill-color": "#20242e" },
    park: { "fill-color": "#1c352d" },
    landcover_wood: { "fill-color": "#172e27" },
    water: { "fill-color": "#12273d" },
    waterway: { "line-color": "#12273d" },
    building: { "fill-color": "#262b38", "fill-outline-color": "#303645" },
    road_area_pier: { "fill-color": "#1c2029" },
    road_pier: { "line-color": "#1c2029" },
    highway_path: { "line-color": "#262b38", ...ROAD_W.path },
    highway_minor: { "line-color": "#2a303f", ...ROAD_W.minor },
    highway_major_casing: { "line-color": "#1f2430", ...ROAD_W.majorCasing },
    highway_major_inner: { "line-color": "#384052", ...ROAD_W.majorInner },
    highway_major_subtle: { "line-color": "#313848", ...ROAD_W.majorSubtle },
    highway_motorway_casing: MOTORWAY_DARK_CASING,
    highway_motorway_inner: MOTORWAY_DARK,
    highway_motorway_subtle: MOTORWAY_DARK,
    highway_motorway_bridge_casing: MOTORWAY_DARK_CASING,
    highway_motorway_bridge_inner: MOTORWAY_DARK,
    tunnel_motorway_casing: { ...MOTORWAY_DARK_CASING, "line-color": "#1a422d" },
    tunnel_motorway_inner: { ...MOTORWAY_DARK, "line-color": "#276644" },
    railway_transit: { "line-color": "#394052" },
    railway_transit_dashline: { "line-color": "#222633" },
    railway_service: { "line-color": "#394052" },
    railway_service_dashline: { "line-color": "#222633" },
    railway: { "line-color": "#394052" },
    railway_dashline: { "line-color": "#222633" },
    "aeroway-area": { "fill-color": "#252a36" },
    "aeroway-runway-casing": { "line-color": "#232836" },
    "aeroway-runway": { "line-color": "#3c4459" },
    "aeroway-taxiway": { "line-color": "#32394b" },
    landcover_ice_shelf: { "fill-color": "#252c3b" },
    landcover_glacier: { "fill-color": "#252c3b" },
    boundary_3: { "line-color": "#4b536b" },
    boundary_2: { "line-color": "#4b536b" },
    boundary_disputed: { "line-color": "#4b536b" },
    waterway_line_label: { "text-color": "#6ba7e6", "text-halo-color": "#12273d" },
    water_name_point_label: { "text-color": "#6ba7e6", "text-halo-color": "#12273d" },
    water_name_line_label: { "text-color": "#6ba7e6", "text-halo-color": "#12273d" },
    airport: { "text-color": "#9aa5b8", "text-halo-color": "#1c2029" },
    label_other: { "text-color": "#8e98ab", "text-halo-color": "#1c2029" },
    label_village: { "text-color": "#eef2f7", "text-halo-color": "#1c2029" },
    label_town: { "text-color": "#eef2f7", "text-halo-color": "#1c2029" },
    label_city: { "text-color": "#eef2f7", "text-halo-color": "#1c2029" },
    label_city_capital: { "text-color": "#eef2f7", "text-halo-color": "#1c2029" },
  };
  // 路線図：JR・札幌市営地下鉄・札幌市電を、路線の色で地図の道路の上・地名の下に重ねる（座標と色は rail.js）。JR は白い破線の入った線、市電は細め。路線名は線に沿って出す
  // 全路線を1つの GeoJSON ソースと最小限のレイヤーにまとめ、ドローコールとワーカー負荷を抑える
  function addRail(map) {
    const rails = window.TT_RAIL ?? [];
    const under = map.getStyle().layers.find((l) => l.type === "symbol")?.id; // 地名より下
    const K = { jr: 1.1, subway: 1, tram: 0.8 };
    const order = { jr: 0, subway: 1, tram: 2 };
    const lineFeatures = [...rails]
      .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9))
      .map((r) => ({
        type: "Feature",
        properties: { name: r.name, color: r.color, kind: r.kind, k: K[r.kind] ?? 1 },
        geometry: { type: "MultiLineString", coordinates: r.lines },
      }));
    map.addSource("rail", { type: "geojson", data: { type: "FeatureCollection", features: lineFeatures } });
    map.addLayer(
      {
        id: "rail-line",
        type: "line",
        source: "rail",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": ["get", "color"],
          "line-width": ["interpolate", ["linear"], ["zoom"], 9, ["*", 1.3, ["get", "k"]], 11, ["*", 1.9, ["get", "k"]], 14, ["*", 2.6, ["get", "k"]], 18, ["*", 5.5, ["get", "k"]]],
          "line-opacity": 1,
        },
      },
      under
    );
    map.addLayer(
      {
        id: "rail-jr-dash",
        type: "line",
        source: "rail",
        minzoom: 13,
        filter: ["==", ["get", "kind"], "jr"],
        paint: {
          "line-color": isDark() ? "#1c2029" : "#fff",
          "line-width": ["interpolate", ["linear"], ["zoom"], 9, 1.3 * 0.45, 11, 1.9 * 0.45, 14, 2.6 * 0.45, 18, 5.5 * 0.45],
          "line-dasharray": [2, 2],
        },
      },
      under
    );
    // 駅：路線の色の点にふち。駅名は寄ったときだけ横に
    const dark = isDark();
    const halo = dark ? "#1c2029" : "#fff";
    const stations = rails.flatMap((r) => (r.stations ?? []).map((s) => ({ type: "Feature", properties: { name: s.name, color: r.color }, geometry: { type: "Point", coordinates: s.at } })));
    map.addSource("rail-stations", { type: "geojson", data: { type: "FeatureCollection", features: stations } });
    map.addLayer({ id: "rail-stations-dot", type: "circle", source: "rail-stations", minzoom: 11, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 1.8, 14, 3.5, 18, 5.5], "circle-color": ["get", "color"], "circle-stroke-color": halo, "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 11, 0.5, 14, 0.9, 18, 1.3] } }, under);
    map.addLayer({
      id: "rail-stations-name",
      type: "symbol",
      source: "rail-stations",
      minzoom: 13,
      layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 13, 12, 16, 15], "text-anchor": "left", "text-offset": [0.6, 0], "text-optional": true },
      paint: { "text-color": dark ? "#eef2f7" : "#1f2836", "text-halo-color": halo, "text-halo-width": 1.5 },
    });
    map.addLayer({
      id: "rail-name",
      type: "symbol",
      source: "rail",
      minzoom: 12,
      layout: { "symbol-placement": "line", "symbol-spacing": 420, "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 11, "text-keep-upright": true },
      paint: { "text-color": ["get", "color"], "text-halo-color": halo, "text-halo-width": 2 },
    });
  }
  // 地下街・地下通路（chika.js）：寄ったときだけ。PLATEAU の床の形と OSM のモールは面、OSM の通路は幅のある帯（拡大率に合わせて実際の幅くらいに）。路線・地名より下
  function addChika(map) {
    const CH = window.TT_CHIKA;
    if (!CH) return;
    const under = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
    const chikaColor = isDark() ? "#4a2d36" : "#f9cdc8";
    // 透かすと帯どうし・面と重なったところが濃くなるので、不透明な色で塗る
    map.addSource("chika", { type: "geojson", data: { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: CH.lines } }, { type: "Feature", properties: {}, geometry: { type: "MultiPolygon", coordinates: [...CH.areas.map((a) => [a]), ...(CH.plateau ?? [])] } }] } });
    map.addLayer({ id: "chika-area", type: "fill", source: "chika", minzoom: 14, filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": chikaColor } }, under);
    map.addLayer({ id: "chika-line", type: "line", source: "chika", minzoom: 14, filter: ["==", ["geometry-type"], "LineString"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": chikaColor, "line-width": ["interpolate", ["exponential", 2], ["zoom"], 14, 3, 18, 36] } }, under);
  }
  // 地図を保存する範囲（sw.js が保存する、tiles.js の MAP_TILES。拡大率14のタイル）の外周を、薄い灰色の線で描く。
  // タイルの4辺のうち、となりのタイルを選んでいない辺だけを線にする
  function addCacheRange(map) {
    const tiles = new Set(self.MAP_TILES ?? []);
    if (!tiles.size) return;
    const n = 2 ** 14;
    const lon = (x) => (x / n) * 360 - 180;
    const lat = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n))) * 180) / Math.PI;
    const lines = [];
    for (const t of tiles) {
      const [x, y] = t.split("/").map(Number);
      if (!tiles.has(`${x}/${y - 1}`)) lines.push([[lon(x), lat(y)], [lon(x + 1), lat(y)]]);
      if (!tiles.has(`${x}/${y + 1}`)) lines.push([[lon(x), lat(y + 1)], [lon(x + 1), lat(y + 1)]]);
      if (!tiles.has(`${x - 1}/${y}`)) lines.push([[lon(x), lat(y)], [lon(x), lat(y + 1)]]);
      if (!tiles.has(`${x + 1}/${y}`)) lines.push([[lon(x + 1), lat(y)], [lon(x + 1), lat(y + 1)]]);
    }
    const under = map.getStyle().layers.find((l) => l.type === "symbol")?.id;
    map.addSource("cache-range", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: lines } } });
    map.addLayer({ id: "cache-range", type: "line", source: "cache-range", layout: { "line-cap": "round" }, paint: { "line-color": isDark() ? "#4a5166" : "#bbb", "line-width": 1.5 } }, under);
  }
  const $osm = $("osm");
  // 周辺の地図のボタン：マップの下の帯（会場マップの「回転・－・全体・＋」の場所・同じ形。map.css の .osmtools）に、周辺の地図のタブのときだけ出す。
  // 保存（地図の保存の設定。offline.js。キャッシュの使えないブラウザでは出さない）・現在地・縮小・全体・拡大
  const $osmTools = $("osmTools");
  if ($osmTools) {
    $osmTools.innerHTML =
      `<button type="button" data-osm="geo" aria-pressed="false" aria-label="${esc(TEXT.geo[1])}">${esc(TEXT.geo[0])}</button>` +
      Object.entries(TEXT.zoom)
        .map(([z, [label, aria]]) => `<button type="button" data-osm="${z}" aria-label="${esc(aria)}">${esc(label)}</button>`)
        .join("");
    if (window.TT_MAP_OFFLINE?.supported) window.TT_MAP_OFFLINE.mount($osmTools);
    $osmTools.hidden = false;
  }
  let geo = null; // MapLibre の現在地（ボタンは隠し、帯の「現在地」から trigger で動かす）
  const $osmIn = $osmTools?.querySelector('[data-osm="in"]');
  const $osmOut = $osmTools?.querySelector('[data-osm="out"]');
  // ＋・－を、これ以上拡大・縮小できないときは押せなくする（要素はキャッシュし、変化時のみ更新）
  const markOsmZoom = () => {
    if (!lmap || !$osmIn || !$osmOut) return;
    const z = lmap.getZoom();
    const inDis = z >= lmap.getMaxZoom() - 0.01;
    const outDis = z <= lmap.getMinZoom() + 0.01;
    if ($osmIn.disabled !== inDis) $osmIn.disabled = inDis;
    if ($osmOut.disabled !== outDis) $osmOut.disabled = outDis;
  };
  $osmTools?.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-osm]");
    if (!b || !lmap) return;
    const k = b.dataset.osm;
    if (k === "in") lmap.zoomIn();
    else if (k === "out") lmap.zoomOut();
    else if (k === "fit") {
      const [w, s, e, n] = M.osm.bbox;
      lmap.fitBounds([[w, s], [e, n]], { padding: 8, bearing: 0 });
    } else if (k === "geo") locate(b);
  });
  // 現在地：追い始めるときは、先に位置を1回取り、保存する範囲（tiles.js の拡大率14のタイル）の外なら確かめてから動かす
  // （範囲の外はオフラインで地図が出ず、会場からも遠いため）。位置が取れないときは MapLibre に任せる（許可の確認・エラーの表示）
  const inSaved = (lng, lat) => {
    const tiles = self.MAP_TILES ?? [];
    if (!tiles.length) return true;
    const n = 2 ** 14;
    const r = (lat * Math.PI) / 180;
    const x = Math.floor(((lng + 180) / 360) * n);
    const y = Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n);
    return tiles.includes(`${x}/${y}`);
  };
  function locate(b) {
    if (!geo) return;
    if (b.getAttribute("aria-pressed") === "true" || !navigator.geolocation) return geo.trigger(); // 追っているときは止める
    navigator.geolocation.getCurrentPosition(
      (p) => {
        if (inSaved(p.coords.longitude, p.coords.latitude) || confirm(TEXT.geoFar)) geo.trigger();
      },
      () => geo.trigger(),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }, // 前に取った位置は使わない（移動したあとに古い位置で確かめないように）
    );
  }
  // スマホでは地図を画面いっぱい（カレンダーの下のバーの裏まで）に広げ、下の帯を地図の上に浮かべる（map.css）。
  // 帯とバーに隠れる高さを、地図の中心から外す（setPadding）
  function coverOsm() {
    if (!lmap) return;
    const tools = document.querySelector(".maptools");
    const over = getComputedStyle(tools).position === "absolute" ? Math.max(0, $osm.getBoundingClientRect().bottom - tools.getBoundingClientRect().top) : 0;
    lmap.setPadding({ top: 0, right: 0, left: 0, bottom: Math.round(over) });
  }
  let osm = false;
  let lmap = null;
  let osmLoading = false;
  // カレンダーの「マップへ」：周辺の地図に切り替えて、そのピンをまん中に出してカードを開く。地図がまだなら、できてから（goPin）
  let wantPin = "";
  let goPin = null;
  function showOsmPin(name) {
    wantPin = name;
    setOsm(true);
    if (lmap) goPin?.();
    else fillOsm(); // 前に読めなかったときは、もう一度読む
  }
  const osmMessage = () => ($osm.innerHTML = `<p class="osm__off">${esc(TEXT.osmOffline)}</p>`);
  async function fillOsm() {
    if (!osm) return;
    if (lmap) {
      lmap.resize(); // 隠していたあいだに枠の大きさが変わっていることがある
      return trainTick?.();
    }
    if (osmLoading) return;
    osmLoading = true;
    let style;
    try {
      [style] = await Promise.all([loadStyle(), loadMapLibre()]);
    } catch {
      osmLoading = false;
      return osmMessage();
    }
    osmLoading = false;
    if (lmap) return;
    $osm.innerHTML = "";
    const ML = window.maplibregl;
    const [w, s, e, n] = M.osm.bbox;
    // 回すのは二本指だけ（マウスの右ドラッグ・キーボードでは回さない。傾けない）。地名は MapLibre が読める向きに保つ。「全体」で北が上に戻る。
    // ホイール・トラックパッドの拡大は MapLibre 標準（なめらか）。左上の出典のリンクは MapLibre の既定で新しいタブ
    lmap = new ML.Map({ container: $osm, style, bounds: [[w, s], [e, n]], fitBoundsOptions: { padding: 8 }, maxZoom: 19, dragRotate: false, pitchWithRotate: false, touchPitch: false, attributionControl: false });
    // 出典（OpenStreetMap などの表示が条件）：左上に、初めから「i」だけに畳んで置く（押すと開く）。下は帯に、右上はほかと重なるため
    const attrib = new ML.AttributionControl({ compact: true, customAttribution: '地下街：<a href="https://www.geospatial.jp/ckan/dataset/plateau-01100-sapporo-shi-2020" target="_blank" rel="noopener">国土交通省 PLATEAU 札幌市（2020年度）</a>を加工' });
    lmap.addControl(attrib, "top-left");
    lmap.once("load", () => attrib._container?.classList.remove("maplibregl-compact-show"));
    lmap.keyboard.disableRotation();
    // 現在地：帯の「現在地」を押すと位置情報の許可を求め、青い点（と精度の円）を出して追う（追っているあいだはボタンを押した色）。地図を動かすと追うのをやめる。
    // 位置は端末の中だけで使い、送らない。MapLibre のボタンは隠す（map.css）
    geo = new ML.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true, showAccuracyCircle: true, fitBoundsOptions: { maxZoom: 16 } });
    lmap.addControl(geo, "top-right");
    const $geo = $osmTools?.querySelector('[data-osm="geo"]');
    const pressGeo = (on) => $geo?.setAttribute("aria-pressed", String(on));
    geo.on("trackuserlocationstart", () => pressGeo(true));
    geo.on("trackuserlocationend", () => pressGeo(false));
    geo.on("error", () => pressGeo(false));
    lmap.on("zoom", markOsmZoom);
    lmap.once("load", markOsmZoom);
    if ($osmTools) new ResizeObserver(coverOsm).observe(document.querySelector(".maptools"));
    coverOsm();
    lmap.once("load", () => {
      addCacheRange(lmap);
      addChika(lmap);
      addRail(lmap);
    });
    // ピン：calendar.events と連動企画（calendar.collabs）の mapDisp（{ 名前: [緯度, 経度] }）から、カレンダーの会場の記号（A・B…）と列の色で立てる。地図だけのピン（map.osm.pins）は先に置いて後ろにする。
    // しずく形の先（まん中から下へ約20px）が場所。ピンを押すと情報カード（pinCard）を上に出す（開くのは1つだけ。もう一度押すか、地図を押すと閉じる）
    let openPin = null;
    const pinOf = new Map(); // 場所の名前 → [ピン, [経度, 緯度]]
    const showPin = (el) => {
      openPin?.classList.remove("is-open");
      openPin?.firstElementChild.setAttribute("aria-expanded", "false");
      openPin = el;
      if (!el) return;
      el.classList.add("is-open");
      el.firstElementChild.setAttribute("aria-expanded", "true");
      // カードが地図の端で切れるときは、収まるまで地図を動かす（左上は、安全な余白を避けた出典の置き場所を端とみなす）
      const r = el.querySelector(".pin__card").getBoundingClientRect();
      const { left, top } = $osm.querySelector(".maplibregl-ctrl-top-left").getBoundingClientRect();
      const { right } = $osm.getBoundingClientRect();
      const dx = Math.min(0, r.left - left - 8) || Math.max(0, r.right - right + 8);
      const dy = Math.min(0, r.top - top - 8);
      if (dx || dy) lmap.panBy([dx, dy]);
    };
    lmap.on("click", () => showPin(null));
    for (const ev of [...(M.osm.pins ?? []), ...collabs, ...(Y.calendar?.events ?? [])]) {
      for (const [name, [lat, lng, own]] of Object.entries(ev.mapDisp ?? {})) {
        const el = Object.assign(document.createElement("div"), {
          className: ev.wide ? "pin pin--wide" : "pin",
          innerHTML: `<button type="button" class="pin__btn" title="${esc(name)}" aria-label="${esc(name)}" aria-expanded="false"><span class="theme-${esc(ev.theme ?? "pink")}"><b>${esc(ev.letter)}</b></span></button>${pinCard(name, ev, own)}`,
        });
        el.addEventListener("click", (e) => {
          e.stopPropagation(); // 地図の click（閉じる）に渡さない
          if (e.target.closest(".pin__btn")) showPin(el === openPin ? null : el);
          else if (e.target.closest("[data-cal]")) toCalendar(collabs.includes(ev) ? ev.id : ev.letter);
          else if (e.target.closest("[data-goods]")) toGoods(ev.goods);
        });
        el.addEventListener("dblclick", (e) => e.stopPropagation()); // カードの上では拡大しない
        pinOf.set(name, [el, [lng, lat]]);
        new ML.Marker({ element: el, anchor: "top-left", offset: [ev.wide ? -23 : -14, -34] }).setLngLat([lng, lat]).addTo(lmap);
      }
    }
    new ResizeObserver(() => {
      if (!$osm.clientWidth) return;
      lmap.resize();
      coverOsm();
    }).observe($osm);
    trainTick = trainMarker(ML, lmap);
    trainTick();
    goPin = () => {
      const name = wantPin;
      wantPin = "";
      const [el, at] = name === "train" ? [null, trainTick()?.getLngLat()] : pinOf.get(name) ?? [];
      if (!at) return;
      lmap.resize(); // 隠していたあいだに枠の大きさが変わっていることがある
      lmap.jumpTo({ center: at, zoom: 15 });
      showPin(el);
    };
    goPin();
  }
  // ピンの情報カード：予定の名前・場所・日付・時間と、カレンダー（予定と連動企画のピンだけ）・グッズ（予定に goods があるときだけ）へのボタン。
  // own は地点ごとの上書き（mapDisp の3つ目）。session があれば、その公演だけを出す
  function pinCard(name, ev, own = {}) {
    const e = { ...ev, ...own };
    const hm = (t) => t.replace(/^0/, "");
    const days = e.from ? `${C.daysText([e.from])}〜${C.daysText([e.to])}` : e.period ?? C.daysText(e.days);
    const sessions = e.sessions?.filter((s) => !own.session || s.id === own.session).map((s) => ({ ...e, ...s })) ?? [e];
    // 日付ごとに時間が違う予定（sub が無い複数セッション）は、時間の行にその日の日付を添える
    const perDay = !own.session && sessions.length > 1 && sessions.every((s) => !s.sub && Array.isArray(s.days) && s.days.length);
    const time = (s) => {
      if (s.allDay) return TEXT.pin.noTime;
      if (!s.start) return "";
      const label = s.startLabel ?? (s.open ? TEXT.pin.start : "");
      const span = `${hm(s.start)}${s.end && s.tentative !== "end" ? `〜${hm(s.end)}` : ""}`;
      return [
        perDay ? C.daysText(s.days) : s.startLabel && !s.open ? "" : s.sub,
        s.open && `${TEXT.pin.open} ${hm(s.open)}`,
        `${label} ${span}`.trim(),
        s.lastEntry && `${TEXT.pin.lastEntry} ${hm(s.lastEntry)}`,
      ].filter(Boolean).join("　");
    };
    const times = sessions.map(time).filter(Boolean);
    const showDays = perDay ? "" : days;
    const fan = ev.official === false;
    // 見出しは予定の名前（<wbr> は折り返してよい位置）、その下に場所。名前の無い地図だけのピンは、場所を見出しにする
    const title = (own.session ? sessions[0] : e).title;
    // 「」の副題は別の行にし、長い題も語の間で折れるよう、改行しない空白はふつうの空白にする
    const names = title?.replace(/[\n\u00A0]/g, " ").split(/<wbr>(?=「)/);
    const head = names ? `${names.map((t) => `<p class="pin__name">${esc(t).replace(/&lt;wbr&gt;/g, "<wbr>")}</p>`).join("")}<p class="pin__place">${esc(name)}</p>` : `<p class="pin__name">${esc(name)}</p>`;
    const go = [
      [...(Y.calendar?.events ?? []), ...collabs].includes(ev) && `<button type="button" data-cal>${esc(TEXT.pin.calendar)}</button>`,
      e.goods && `<button type="button" data-goods>${esc(e.goods.startsWith("food-") ? TEXT.pin.menu : TEXT.pin.goods)}</button>`,
    ].filter(Boolean);
    return `<div class="pin__card${fan ? " pin__card--fan" : ""} theme-${esc(ev.theme ?? "pink")}">${fan ? `<p class="pin__chip">${esc(TEXT.pin.fan)}</p>` : ""}${e.mikunavi ? `<p class="pin__chip pin__chip--navi">${esc(TEXT.pin.mikunavi)}</p>` : ""}${head}${showDays ? `<p>${esc(showDays)}</p>` : ""}${times.map((t) => `<p>${esc(t)}</p>`).join("")}${e.pinNote ? `<p class="pin__note">${esc(e.pinNote)}</p>` : ""}${go.length ? `<div class="pin__go">${go.join("")}</div>` : ""}</div>`;
  }
  // 雪ミク電車の現在位置ピン（時刻表からの予測は ../assets/js/train.js の共通計算を使用）。運行中は走行位置を、運行外は車庫に「お休み中」を置き、地図が見えているあいだ15秒ごとに更新する
  let trainTick = null;
  function trainMarker(ML, lmap) {
    const T = window.TT_TRAIN;
    if (!T?.GEO) return () => {};
    const { nowJST } = window.TT_UTIL;
    const { dayType, keypoints, locate, parseAt } = T;
    const N = T.stations.length;
    // 線路の折れ線（緯度経度を東西の縮みに合わせて平面にする）と、停留場ごとの始点からの距離
    const K = Math.cos((43.05 * Math.PI) / 180);
    const pts = [];
    const stIdx = [];
    T.GEO.st.forEach((p, i) => {
      stIdx[i] = pts.length;
      pts.push(p, ...(T.GEO.corners[i] ?? []));
    });
    const d = (a, b) => Math.hypot(b[0] - a[0], (b[1] - a[1]) * K);
    const cum = [0];
    pts.forEach((p, k) => cum.push(cum[k] + d(p, pts[(k + 1) % pts.length])));
    const stDist = [...stIdx.map((k) => cum[k]), cum[pts.length]];
    const latlngAt = (pos) => {
      const i = Math.min(Math.floor(pos), N - 1);
      const t = stDist[i] + (pos - i) * (stDist[i + 1] - stDist[i]);
      let k = 0;
      while (k < pts.length - 1 && cum[k + 1] <= t) k++;
      const f = (t - cum[k]) / (cum[k + 1] - cum[k]);
      const a = pts[k];
      const b = pts[(k + 1) % pts.length];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    };
    // 場所を決まった点で示すピンではなく、動いている現在位置の見た目（まわりに広がる輪と、市電の絵）
    const tram = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2 11 4H7a2 2 0 0 0-2 2v9a3 3 0 0 0 2 2.8L5.5 20h2l1-1.5h7l1 1.5h2L17 17.8A3 3 0 0 0 19 15V6a2 2 0 0 0-2-2h-4zM7 7h10v4H7zm2 6.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4m6 0a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4"/></svg>`;
    const name = "雪ミク電車はこのあたり";
    const el = Object.assign(document.createElement("div"), { className: "train", title: name, innerHTML: `<span class="theme-indigo">${tram}</span><i class="train__dir theme-indigo"></i><em class="pin__label train__label">${name}</em>` });
    const $dir = el.querySelector(".train__dir");
    const $label = el.querySelector(".train__label");
    const REST = { name: "雪ミク電車はお休み中", at: [43.03044406507684, 141.3363421890199] };
    let marker = null;
    // ▲の向きは、北からの向き（north）から地図を回した分（bearing）を引く
    let north = 0;
    let lastDeg = "";
    const aim = () => {
      const deg = `${(north - lmap.getBearing()).toFixed(0)}deg`;
      if (deg === lastDeg) return;
      lastDeg = deg;
      $dir.style.setProperty("rotate", deg);
    };
    lmap.on("rotate", aim);
    return () => {
      const now = parseAt() ?? nowJST();
      const type = dayType(now.dateId);
      const loc = type ? locate(keypoints(type), now.min) : null;
      const active = loc && (loc.state === "stop" || loc.state === "run");
      // 運行していないとき（期間外・始発前・終電後）は、車庫の位置に「お休み中」を出す
      const rest = !active;
      el.classList.toggle("is-rest", rest);
      el.title = $label.textContent = rest ? REST.name : name;
      if (rest) {
        marker ??= new ML.Marker({ element: el }).setLngLat([REST.at[1], REST.at[0]]).addTo(lmap);
        marker.setLngLat([REST.at[1], REST.at[0]]);
        return marker;
      }
      const at = latlngAt(loc.pos);
      marker ??= new ML.Marker({ element: el }).setLngLat([at[1], at[0]]).addTo(lmap);
      marker.setLngLat([at[1], at[0]]);
      // 進行方向の▲：少し先の位置との向き（北から時計回り）。外回りは停留場の番号が増える向き、内回りは減る向き
      const wrap = (p) => ((p % N) + N) % N;
      const ahead = latlngAt(wrap(loc.pos + (T[type].direction === "outer" ? 0.05 : -0.05)));
      north = (Math.atan2((ahead[1] - at[1]) * K, ahead[0] - at[0]) * 180) / Math.PI;
      aim();
      return marker;
    };
  }
  setInterval(() => osm && !document.hidden && trainTick?.(), 15000);
  addEventListener("online", fillOsm);
  // オフラインのあいだ取れなかったタイルは、sw.js が空で返していて地図が空のまま覚えているので、オンラインに戻ったら読み直す
  addEventListener("online", () => {
    if (!lmap) return;
    for (const [id, s] of Object.entries(lmap.getStyle().sources)) if (s.type === "vector" && s.url) lmap.getSource(id)?.setUrl?.(s.url);
  });
  function setOsm(on) {
    if (on === osm) return;
    osm = on;
    $("mapbox").classList.toggle("is-osm", on);
    markTabs();
    fillOsm();
  }
  // フロアを切り替える（#map-○○ で開いたときも）
  function setFloor(id) {
    if (id === OSM && M.osm) {
      setOsm(true);
      return true;
    }
    const f = M.floors.find((x) => x.id === id);
    if (!f) return false;
    setOsm(false);
    if (f !== floor) {
      floor = f;
      unTilt();
      renderMap();
      initialZoom();
    }
    return true;
  }

  // マップを右へ90度ずつ回す（rot は回した回数。0〜3）。絵を回すのではなく、データの座標を回してから描くので、文字は立ったまま。
  // 回すあいだは文字を消し、TURN ms かけて回してから文字を出す（map.css の .is-turning）。
  // 縦横が入れ替わると枠に収まる大きさ（1倍）も変わるので、先に回したデータで描き直し、その絵に「回す前の向き・大きさ・位置」に見える変形をかけてから、
  // 変形を外していく（回転と拡大縮小が一緒に滑らかに動く）
  // 二本指で傾けているとき（tilt）は、まず傾きを戻して 90度ずつの向きにそろえる（枠のまん中を軸に TURN ms かけて）
  const TURN = 375; // 0.3秒の0.8倍速
  let turning = 0;
  let straight = 0;
  let straightAnchor = null; // アニメーション途中で止められたときに位置を確定するための基準 { p, sx, sy }
  const stopStraight = () => {
    if (!straight) return;
    cancelAnimationFrame(straight);
    straight = 0;
    const a = straightAnchor;
    straightAnchor = null;
    liveUnit = 0;
    setSvgRaster(false);
    $map.classList.remove("is-pinching");
    sizeMap();
    if (a) {
      const to = scrollFor(a.p, a.sx, a.sy);
      $map.scrollLeft = to.left;
      $map.scrollTop = to.top;
    }
    markZoomBtns();
  };
  // フロアを開き直したときは、傾きを戻す（90度ずつの向きは autoRot が決める）
  const unTilt = () => {
    cancelAnimationFrame(straight);
    straight = 0;
    straightAnchor = null;
    pinch = null;
    liveUnit = 0;
    setSvgRaster(false);
    $map.classList.remove("is-pinching");
    tilt = 0;
  };
  function straighten() {
    cancelAnimationFrame(glide);
    stopStraight();
    const [sx, sy] = seenMid();
    const p = toMap(sx, sy);
    const [cx, cy] = canvasMid();
    const from = tilt;
    const u0 = unit;
    liveUnit = u0;
    setSvgRaster(true);
    $map.classList.add("is-pinching");
    straightAnchor = { p, sx, sy };
    const t0 = performance.now();
    const step = (now) => {
      const k = behavior === "auto" ? 1 : Math.min(1, (now - t0) / TURN);
      tilt = from * Math.pow(1 - k, 3); // easeOutCubic
      unit = u0;
      zoom = clampZoom(u0 / fitOf());
      if (k < 1) {
        placePlate(p, sx, sy, u0, cx, cy);
        straight = requestAnimationFrame(step);
      } else {
        straight = 0;
        straightAnchor = null;
        liveUnit = 0;
        $map.classList.remove("is-pinching");
        tilt = 0;
        sizeMap();
        const to = scrollFor(p, sx, sy);
        $map.scrollLeft = to.left;
        $map.scrollTop = to.top;
        markZoomBtns();
      }
    };
    anchored = false;
    straight = requestAnimationFrame(step);
  }
  // 「全体」：回した向き・傾き・拡大・位置を、開いたときの向き（wantRot）の全体表示（まん中）に、FIT ms かけて戻す。
  // 角度は近いほうへ回し（45度を超えたところで文字が立ち直る）、大きさは比で、見えている範囲のまん中にあるマップの位置はフロアのまん中へ寄せる
  const FIT = 450;
  function fitAll() {
    if (turning) return; // 90度回している途中は、絵に変形がかかっていて位置を測れない
    cancelAnimationFrame(glide);
    stopStraight();
    pinch = null;
    anchored = false;
    const want = wantRot();
    const d0 = rot * 90 + tilt;
    const d1 = d0 + turnOf(d0, want * 90);
    const [, , fw, fh] = floor.view;
    const [w1, h1] = want % 2 ? [fh, fw] : [fw, fh];
    const u0 = unit;
    const u1 = Math.min(innerW() / w1, innerH() / h1);
    const [sx, sy] = seenMid();
    const p0 = toMap(sx, sy);
    let [cx, cy] = canvasMid();
    liveUnit = u0;
    setSvgRaster(true);
    $map.classList.add("is-pinching");
    straightAnchor = { p: p0, sx, sy };
    const t0 = performance.now();
    const step = (now) => {
      const k = behavior === "auto" ? 1 : Math.min(1, (now - t0) / FIT);
      const e = 1 - Math.pow(1 - k, 3); // easeOutCubic
      const prevRot = rot;
      twist(d0 + (d1 - d0) * e);
      const u = (unit = u0 * Math.pow(u1 / u0, e));
      zoom = u / fitOf(); // 途中は 1倍より小さくなることがあるので、範囲に収めない
      const pCur = [p0[0] * (1 - e), p0[1] * (1 - e)];
      straightAnchor = { p: pCur, sx, sy };
      if (k < 1) {
        if (rot !== prevRot) [cx, cy] = canvasMid();
        placePlate(pCur, sx, sy, u, cx, cy);
        return void (straight = requestAnimationFrame(step));
      }
      straight = 0;
      straightAnchor = null;
      liveUnit = 0;
      $map.classList.remove("is-pinching");
      tilt = 0;
      setZoom(1);
      centerMid();
    };
    straight = requestAnimationFrame(step);
  }
  function turnMap() {
    if (turning) return; // 回している途中は、絵に変形がかかっていて位置を測れない
    stopStraight();
    if (Math.abs(tilt) >= 0.5) return straighten();
    const r0 = $cv().getBoundingClientRect();
    const m = seenRect();
    const p = toMap(...seenMid());
    tilt = 0;
    rot = (rot + 1) % 4;
    renderMap();
    const to = scrollFor(p, ...seenMid());
    $map.scrollLeft = to.left;
    $map.scrollTop = to.top;
    if (behavior === "auto") return; // 動きを減らす設定では、すぐ切り替える
    cancelAnimationFrame(glide);
    $map.classList.add("is-turning");
    const $canvas = $cv();
    const rn = $canvas.getBoundingClientRect();
    // 新しい絵の点 p（絵の左上からの px）が、回す前の絵で同じ場所だった画面の位置：r0 + (p.y / s, r0.height - p.x / s)（s は大きさの比）。
    // 枠のまん中 o を軸に、左へ90度回して 1/s 倍し、残りのずれを translate で足す
    const s = rn.width / r0.height;
    const o = [m.left + m.width / 2 - rn.left, m.top + m.height / 2 - rn.top];
    const tx = r0.left - rn.left - o[0] + o[1] / s;
    const ty = r0.top - rn.top + r0.height - o[1] - o[0] / s;
    $canvas.style.transition = "none";
    $canvas.style.transformOrigin = `${o[0]}px ${o[1]}px`;
    $canvas.style.transform = `translate(${tx}px, ${ty}px) rotate(-90deg) scale(${1 / s})`;
    void $canvas.offsetWidth; // 回す前の見た目から動き始める
    $canvas.style.transition = "";
    $canvas.style.transform = "";
    // 描き直した文字は、回し終わってから出す
    turning = setTimeout(() => {
      $map.classList.remove("is-turning");
      turning = 0;
    }, TURN);
  }
  // ---------- 開始とサイズ更新 ----------
  // 読み込み時に大きさが0だったときは、見えたとき（ResizeObserver）に初めの拡大率（initialZoom）にする
  let inited = false;
  function show() {
    window.TT_SYNC?.(); // カレンダーの中なら、下のバーに重なる高さを測り直す
    if (!$map.clientWidth) return;
    readPad();
    if (!inited) {
      inited = true;
      initialZoom();
      return;
    }
    sizeMap();
    keepMid();
  }

  // ---------- 開始 ----------
  renderStatic();
  renderMap();
  if (M.osm) setOsm(true);
  show();

  // ---------- ハッシュとグッズのページからの知らせ ----------
  // #booth-○○ ならそのブースをマップで示す。#map-○○ ならそのフロアのタブ
  function openHash() {
    let id = "";
    let tab = "";
    try {
      id = decodeURIComponent(location.hash.match(/^#booth-(.+)$/)?.[1] ?? "");
      tab = decodeURIComponent(location.hash.match(/^#map-(.+)$/)?.[1] ?? "");
    } catch {
      return; // 壊れたハッシュは無視する
    }
    if (tab) setFloor(tab);
    else if (onMap(id)) pick(id, { toMap: true });
  }
  window.addEventListener("hashchange", openHash);
  openHash();
  if (!embedded) return;
  addEventListener("message", (ev) => {
    const m = ev.data;
    if (!TT_UTIL.sameOrigin(ev) || ev.source !== parent || m?.sm27 !== TALK) return;
    if (m.type === "pick") onMap(m.id) && pick(m.id, { toMap: m.show });
    else if (m.type === "pin") showOsmPin(m.name);
    else if (m.type === "hits") setHits(new Set(m.hits), m.active);
  });
  tell({ type: "ready" });
})();
