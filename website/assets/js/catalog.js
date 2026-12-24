// グッズのデータの整理（グッズのページ goods.js・ほしいものリスト wishlist.js・会場マップ ../map/map.js が使う）。
// 年のデータ（../assets/2027/data.js の window.TT_YEAR）を売り場・ブースごとに分け、タグ・検索・売り場の決まりをまとめる。カードなどの画面は各ページが作る。
// 使い方：const C = window.TT_CATALOG(window.TT_YEAR)
window.TT_CATALOG = (Y) => {
  const { esc, dayInfo } = window.TT_UTIL; // 共通の ../assets/js/util.js
  const G = Y.goods;
  const M = Y.map;

  // ---------- カレンダーの予定から引く ----------
  // 売り場・ブース・ライブ物販・ポップアップ・情報元は event（予定の id）で予定を指し、日時・場所・リンク・色を予定から取る（同じことを2か所に書かない）
  const eventBy = new Map((Y.calendar?.events ?? []).filter((e) => e.id).map((e) => [e.id, e]));
  const eventOf = (x) => (x?.event ? eventBy.get(x.event) : undefined);
  const dayText = (id) => `${dayInfo(id).label}（${dayInfo(id).weekJa}）`;
  // 予定の日付。3日以上続くときは「初日〜最終日」、ほかは「・」で並べる
  const daysText = (ds = []) =>
    ds.length >= 3 && (Date.parse(ds.at(-1)) - Date.parse(ds[0])) / 864e5 === ds.length - 1 ? `${dayText(ds[0])}〜${dayText(ds.at(-1))}` : ds.map(dayText).join("・");
  // 予定の日時の文（"2/6（土）・2/7（日）　10:00〜17:00（最終入場16:30）"。時間が未発表なら「時間未発表」）。price で料金も足す
  const whenOf = (ev, { price = false } = {}) => {
    const hm = (t) => t.replace(/^0/, "");
    const time = ev.allDay ? "時間未発表" : ev.start && ev.end ? `${hm(ev.start)}〜${hm(ev.end)}${ev.lastEntry ? `（最終入場${hm(ev.lastEntry)}）` : ""}` : "";
    return [daysText(ev.days), time].filter(Boolean).join("　") + (price && typeof ev.price === "string" ? `、${ev.price}` : "");
  };
  // 売り場の色：goods.placeEvents（売り場→予定の id）の予定の theme
  const placeThemes = Object.fromEntries(Object.entries(G.placeEvents ?? {}).map(([k, id]) => [k, eventBy.get(id)?.theme]));
  // 情報元：event があれば、URL はその予定の最初のリンク
  const notices = (G.notices ?? []).map((n) => (n.url ? n : { ...n, url: eventOf(n)?.links?.[0]?.url }));
  // 公式の会場マップ：予定のリンクのうち map（マップでの名前）を書いたもの。フロアは予定の id と同じ id のもの
  const officialMaps = (Y.calendar?.events ?? []).flatMap((ev) => (ev.links ?? []).filter((l) => l.map).map((l) => ({ floor: ev.id, label: l.map, url: l.url })));
  // 会場の売り場・設備の説明（map.spots）：event があれば、日時・場所（spot の floor、無ければ予定の floor）の行とリンクを予定から足す
  const spotOf = (s) => {
    const ev = eventOf(s);
    if (!ev) return s;
    const at = s.floor ?? ev.floor;
    return { ...s, lines: [whenOf(ev, { price: true }), ...(at ? [`場所は${at}`] : []), ...(s.lines ?? [])], links: [...(ev.links ?? []).map(({ label, url }) => ({ label, url })), ...(s.links ?? [])] };
  };

  // 文言（年に関係しないもの。popup の表示名のみ年データから取得）
  const TEXT = {
    // 売り場。グッズのページのしぼり込みのボタン・節の見出しと、ほしいものリストの売り場（spot は会場の売り場・設備の説明）
    at: { official: "公式物販", booth: "企業ブース", live: "ライブ物販", popup: G.popup?.tabLabel ?? "ポップアップ", food: G.food?.tabLabel ?? "コラボメニュー", loose: "売り場の記載なし", spot: "会場案内" },
    // 品名の前のタグ。情報元（ブースの品だけ。公式物販は公式の一覧に載るものだけなので付けない）
    tags: { official: "公式", maker: "企業" },
    count: (n) => `${n}点`,
    boothName: (no) => `ブース${no}`,
  };

  const yen = (n) => `¥${n.toLocaleString("ja-JP")}`;
  // 品名の先頭の「SNOW MIKU ○○○○」は、ほとんどに付くので表示では省く（検索は元の名前で）
  const short = (name) => name.replace(/^「?SNOW MIKU \d{4}」?\s*/, "");
  // 検索用：全角半角・大文字小文字・カタカナとひらがなの違いと、空白・中黒を無視する
  const norm = (s) =>
    String(s)
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
      .replace(/[\s・]/g, "");
  // Map.groupBy の代わり（iOS 17.3 以前にも無いため）
  const groupBy = (list, key) => list.reduce((m, x) => m.set(key(x), [...(m.get(key(x)) ?? []), x]), new Map());

  // ---------- 売り場ごとに分ける ----------
  const booths = G.booths;
  const boothBy = new Map(booths.map((b) => [b.no, b]));
  const noticeBy = new Map(notices.map((n) => [n.id, n]));
  // 情報元：src が無いグッズは公式のグッズ一覧だけに載るもの
  const srcOf = (g) => g.src ?? ["official"];
  // 会場で売るか（会場の売り場はデータの onSite）
  const onSale = (g) => g.places.some((p) => G.onSite.includes(p));
  // ブース／公式物販（floor: "official"）／ライブ物販（floor: "live"）／会場の外のポップアップ（floor: "popup"）／売り場の記載なし（会場で売らず、ブースで展示もしないものは出さない）。
  // 品は1件のまま、複数の売り場に出せる：booth はブースの番号1つか配列。floor と booth は両方書ける
  const boothsOf = (g) => [].concat(g.booth ?? []);
  const goodsAt = new Map();
  const officialGoods = [];
  const liveGoods = [];
  const popupGoods = [];
  const foodGoods = [];
  const looseGoods = [];
  for (const g of G.items) {
    for (const no of boothsOf(g)) goodsAt.set(no, [...(goodsAt.get(no) ?? []), g]);
    if (g.floor === "official") officialGoods.push(g);
    else if (g.floor === "live") liveGoods.push(g);
    else if (g.floor === "popup") popupGoods.push(g);
    else if (g.floor === "food") foodGoods.push(g);
    else if (!boothsOf(g).length && onSale(g)) looseGoods.push(g);
  }
  // ブースで売る品（タグの順に並べる。下の byTags）
  const saleOf = (no) => (goodsAt.get(no) ?? []).filter(onSale).sort(byTags({ src: true }));

  // ---------- ブース ----------
  // 中身の種類と色（base.css の .theme-○○）：販売＝ピンク・公式掲載＝金・展示・体験＝紫・配布・特典＝オレンジ
  const KIND_THEME = { sale: "pink", intro: "gold", exhibit: "violet", gift: "orange" };
  const boothText = (b) => [b.name, b.short, b.org, b.label].filter(Boolean).join("|");
  // ブースの種類（kinds。マップとカードの色 theme は先頭のもの：販売＞展示・体験＞配布・特典）と、検索用の文字（text）
  const boothInfo = new Map(
    booths.map((b) => {
      const gs = goodsAt.get(b.no) ?? [];
      const kinds = [
        (gs.some(onSale) || b.more?.length) && "sale",
        (gs.some((g) => !onSale(g)) || b.shows?.length) && "exhibit",
        b.gifts?.length && "gift",
      ].filter(Boolean);
      const words = [boothText(b), ...gs.flatMap((g) => [g.name, g.maker]), ...(b.more ?? []), ...(b.shows ?? []), ...(b.gifts ?? []), ...(b.notes ?? [])];
      return [b.no, { kinds, theme: KIND_THEME[kinds[0] ?? "sale"], text: norm(words.filter(Boolean).join("|")) }];
    })
  );
  const boothLabel = (b) => b.label ?? b.no;
  const boothName = (b) => b.label ?? TEXT.boothName(b.no);

  // ---------- タグ ----------
  // タグはどれも同じ大きさ（goods.css の .tag）で、品名の前に TAG_ORDER の順に並べる：
  // 限定＞企業＞公式＞売り場（データの places に書いた順。27年はHMVPOP限定＞小樽＞チカホ＞HMV＞空港＞ライブ会場）＞先行＞受注＞予約
  // （限定・先行・受注・予約はデータのnote、企業・公式は情報元でブースの品だけ）。
  // TAG_ORDER に無いもの（ほかの note）は最後。その節の売り場（here。ライブ物販の節のライブ会場など）のタグは出さない。
  // カードの中の品もこの順に並べる（限定のある品が先、次に企業のタグのある品…。byTags）
  const TAG_ORDER = ["限定", "maker", "official", ...Object.keys(G.places), "先行", "受注", "予約"];
  const rank = (k) => (TAG_ORDER.includes(k) ? TAG_ORDER.indexOf(k) : TAG_ORDER.length);
  const tagKeys = (g, { src = false, here = [] } = {}) =>
    [
      g.note,
      src && srcOf(g).some((id) => id !== "official") && "maker",
      src && srcOf(g).includes("official") && "official",
      ...g.places.filter((p) => !here.includes(p)),
    ]
      .filter(Boolean)
      .sort((a, b) => rank(a) - rank(b));
  function byTags(opts) {
    return (a, b) => {
      const ka = tagKeys(a, opts);
      const kb = tagKeys(b, opts);
      for (const k of TAG_ORDER) if (ka.includes(k) !== kb.includes(k)) return ka.includes(k) ? -1 : 1;
      return 0;
    };
  }
  // タグに付ける CSS クラス。売り場固有の色は data.js の goods.placeEvents の予定の色（共通の .theme-*）
  const tagCls = (k) => {
    if (!k) return "";
    if (k === "maker" || k === "official" || k === "no") return `tag--${k}`;
    if (k in G.places) return placeThemes[k] ? `tag--theme theme-${placeThemes[k]}` : "";
    return "tag--note";
  };
  const tag = (kind, text) => {
    const cls = tagCls(kind);
    return `<span class="tag${cls ? ` ${esc(cls)}` : ""}">${esc(text)}</span>`;
  };
  const tagHtml = (k) =>
    k === "maker" || k === "official" ? tag(k, TEXT.tags[k]) : k in G.places ? tag(k, G.places[k]) : tag("note", k);
  // skip は出さないタグ1つ（ほしいものリストをタグでまとめたときの、見出しと同じタグ）
  const tagsOf = (g, opts) => tagKeys(g, opts).filter((k) => k !== opts?.skip).map(tagHtml).join("");

  // 売り場（ほしいものリストの並べ替えと表示）：公式物販 → 企業ブース（データのブースの順）→ ライブ物販 → ポップアップ → 売り場の記載なし。
  // 複数の売り場の品は1つにする（floor を優先し、無ければデータの順で最初のブース）
  function whereOf(g) {
    if (g.floor === "official") return { order: 0, sub: 0, label: TEXT.at.official };
    if (g.floor === "live") return { order: 2, sub: 0, label: TEXT.at.live };
    if (g.floor === "popup") return { order: 3, sub: 0, label: TEXT.at.popup };
    if (g.floor === "food") return { order: 4, sub: 0, label: TEXT.at.food };
    const nos = boothsOf(g);
    const b = booths.find((x) => nos.includes(x.no));
    if (b) return { order: 1, sub: booths.indexOf(b), label: `${boothName(b)} ${b.name}`, no: b.no };
    return { order: 5, sub: 0, label: TEXT.at.loose };
  }

  // ---------- 書き写しの確認 ----------
  // 年のデータを作るときに、ブースの割り当て漏れ・重複・マップとのずれに気づけるように。手元で開いたときだけ、コンソールに警告する（画面には出さない）
  if (["localhost", "127.0.0.1"].includes(location.hostname)) {
    const warn = (msg) => console.warn(`[data] ${msg}`);
    const ids = new Set();
    for (const g of G.items) {
      if (ids.has(g.id)) warn(`グッズの id が重複: ${g.id}`);
      ids.add(g.id);
      for (const no of boothsOf(g)) if (!boothBy.has(no)) warn(`グッズのブースが一覧に無い: ${g.id} → ${no}`);
      if (g.floor && !["official", "live", "popup", "food"].includes(g.floor)) warn(`売り場（floor）は official・live・popup・food のどれか: ${g.id} → ${g.floor}`);
      for (const n of srcOf(g)) if (n !== "official" && !noticeBy.has(n)) warn(`グッズの情報元が notices に無い: ${g.id} → ${n}`);
    }
    for (const x of [...Object.values(M.spots), ...booths, ...notices, G.live, G.popup]) if (x?.event && !eventBy.has(x.event)) warn(`event の予定が無い: ${x.event}`);
    for (const [k, id] of Object.entries(G.placeEvents ?? {})) if (!eventBy.has(id)) warn(`placeEvents の予定が無い: ${k} → ${id}`);
    for (const m of officialMaps) if (!M.floors.some((f) => f.id === m.floor)) warn(`マップでの名前（map）のリンクの予定と同じ id のフロアが無い: ${m.floor}`);
    const onMap = new Set(M.floors.flatMap((f) => [...Object.keys(f.booths), ...f.areas.flatMap((a) => M.spots[a.spot]?.booths ?? [])]));
    for (const b of booths) if (!onMap.has(b.no)) warn(`マップに無いブース: ${b.no}`);
    for (const no of onMap) if (!boothBy.has(no)) warn(`一覧に無いブースがマップにある: ${no}`);
  }

  return {
    TEXT, yen, short, norm, groupBy,
    eventOf, daysText, whenOf, notices, officialMaps, spotOf,
    boothBy, noticeBy, srcOf, onSale, boothsOf, goodsAt, officialGoods, liveGoods, popupGoods, foodGoods, looseGoods, saleOf,
    KIND_THEME, boothInfo, boothText, boothLabel, boothName,
    rank, tagKeys, byTags, tagCls, tag, tagsOf, whereOf,
  };
};
