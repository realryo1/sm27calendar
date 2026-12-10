// ほしいものリスト（グッズのページ）。品の行の左端の♡（goods.js の .wish）で入れ、浮かぶボタンからリストを開く。見た目は wishlist.css。
// リストは年ごとにブラウザ（localStorage の sm27-wish-年）に保存する（別のタブ・カレンダーの中の iframe とは storage イベントで合わせる）。
// まとめ方（タグ・ブース）と並び順（値段・ブース）、個数を持ち、PDF はブラウザの印刷で、画像は印刷と同じ表を写して PNG で出す（印刷用の表 #wishPrint だけを印刷する。wishlist.css の @media print）。
// リストはリンク（カレンダーの ?view=goods&wish=id.個数,…）にでき、PDF にはそのリンクと QR コードを載せる。リンクを開くと、今のリストに合わせるか置き換えるかを選んで読み込む。
// 2カラム（641px〜）では、浮かぶボタンの代わりに左カラム（#wish）に常時表示する。
// 使い方：ページの一覧を描いたあとに window.TT_WISH(TT_GOODS, TT_CATALOG の戻り値)
window.TT_WISH = (D, C) => {
  const { esc } = window.TT_UTIL;
  const KEY = `sm27-wish-${D.year}`;
  const GROUP_KEY = "sm27-wish-group";
  const SORT_KEY = "sm27-wish-sort";
  const TAGS_KEY = "sm27-wish-tags";

  const TEXT = {
    title: "ほしいものリスト",
    close: "閉じる",
    // まとめ方：tag＝いちばん上のタグ（限定＞企業＞公式＞…）ごと、where＝ブース（売り場）ごと。並び順：まとまりの中の並び（値段は高い順、ブースはブースの順）
    groups: { tag: "タグ", where: "ブース" },
    groupLabel: "まとめ方",
    sorts: { price: "値段", where: "ブース" },
    sortLabel: "並び順",
    viewLabel: "表示",
    tagsToggle: "タグを表示", // リストの品のタグを出すか（押して切り替え）
    full: "全画面", // リストを画面いっぱいに広げる（押して切り替え）
    menu: "設定・保存", // まとめ方・並び順・タグ・全画面と、すべて消す・リンク・PDF・画像のボタンを開け閉めする
    noTag: "タグなし",
    printOrder: (g, s) => `まとめ方：${g}／並び順：${s}`,
    empty: "まだ入っていません。品の行の♡を押すと入ります。",
    total: "合計",
    count: C.TEXT.count,
    noPrice: "価格未定",
    noPriceNote: (n) => `価格未定の品${n}点は合計に含みません`,
    minus: (name) => `${name}を1つ減らす`,
    plus: (name) => `${name}を1つ増やす`,
    remove: (name) => `${name}をリストから外す`,
    print: "PDF・印刷",
    copy: "リンクコピー",
    copied: "コピーしました",
    copyPrompt: "このリンクをコピーしてください",
    clear: "すべて消す",
    // リンクから読み込む
    importTitle: "リンクのほしいものリスト",
    importLead: (n, q) => `${n}品（${q}点）が入ったリンクです。今のリストにどう入れますか？`,
    importMissing: (n) => `${n}品はこのページのデータに無いので入れません。`,
    importHave: (n) => `リストに${n}`,
    importMerge: "今のリストに合わせる",
    importReplace: "置き換える",
    importCancel: "読み込まない",
    clearConfirm: "ほしいものリストをすべて消しますか？",
    // 印刷（PDF）
    printTitle: (name) => `ほしいものリスト　${name}`,
    printMade: (d) => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日に作成`,
    printNote: (name) => `${name}非公式アプリで作成。価格は税込。売り場・価格は変わることがあります。`,
    printCols: ["", "売り場", "品名", "単価", "個数", "小計"],
    printFile: (name) => `ほしいものリスト_${name}`,
    printLink: "QRコードかリンクから、このリストをスマホなどで開けます",
    printOpen: "このリストを開く",
    image: "画像で保存",
    imageFail: "画像を作れませんでした。通信できるところで、もう一度試してください。",
    imageNote: "画像を長押し（パソコンは右クリック）して保存してください。",
    imageAlt: "ほしいものリストの画像",
    download: "ダウンロード",
  };
  // QR コードを作るライブラリ（qrcode-generator 1.4.4、MIT）。リストを開いたときに読み込み始め、PDF を作るときに使う
  const QR_SRC = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
  const QR_SRI = "sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1";
  // 画像で保存：PDF（印刷）と同じ表を画像に写すライブラリ（html2canvas 1.4.1、MIT）。リストを開いたときに読み込み始める
  const H2C_SRC = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
  const H2C_SRI = "sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H";

  // リストが空のときのイラスト：品の行（♡・品名・値段を線で）の♡を指（矢印）が押し、♡が塗られる。動きは wishlist.css の demo-○○
  // ♡の形は goods.css の --heart-line・--heart と同じ
  const EMPTY_ART = `<svg class="demo" viewBox="0 0 220 76" aria-hidden="true">
    <rect class="demo__row" x="4" y="10" width="212" height="44" rx="10"/>
    <g transform="translate(14 20)">
      <path class="demo__line" d="M12 20s-7-4.3-9-8.6C1.6 8.3 3.5 5 6.8 5c2 0 3.5 1.2 5.2 3.1C13.7 6.2 15.2 5 17.2 5c3.3 0 5.2 3.3 3.8 6.4C19 15.7 12 20 12 20z"/>
      <path class="demo__fill" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.3 5.3 3.2 1.6-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/>
    </g>
    <circle class="demo__ring" cx="26" cy="32" r="14"/>
    <rect class="demo__bar" x="48" y="22" width="96" height="9" rx="4.5"/>
    <rect class="demo__bar demo__bar--sub" x="48" y="36" width="56" height="7" rx="3.5"/>
    <rect class="demo__bar demo__bar--sub" x="166" y="26" width="38" height="11" rx="5.5"/>
    <g transform="translate(28 36)">
      <path class="demo__hand" d="M0 0v22l6-5 4 9 4-2-4-9h8z"/>
    </g>
  </svg>`;

  // 品を外すボタンのゴミ箱の形
  const TRASH = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>`;

  const goodsBy = new Map(D.goods.map((g) => [g.id, g]));
  const { yen } = C;

  // ---------- 保存（{ グッズの id: 個数 }。データに無くなった id は捨てる） ----------
  const load = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? "{}");
      return Object.fromEntries(Object.entries(v).filter(([id, n]) => goodsBy.has(id) && n >= 0));
    } catch {
      return {};
    }
  };
  let wish = load();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(wish));
    } catch {
      // 保存できない（プライベートブラウズなど）ときは、このページを開いているあいだだけ覚える
    }
  };
  const loadPref = (key, list, def) => {
    try {
      const v = localStorage.getItem(key);
      return v in list ? v : def;
    } catch {
      return def;
    }
  };
  let group = loadPref(GROUP_KEY, TEXT.groups, "where");
  let sort = loadPref(SORT_KEY, TEXT.sorts, "price");
  let showTags = loadPref(TAGS_KEY, { on: 1, off: 1 }, "on") === "on";
  let full = false; // 全画面で見ているか（覚えない）
  let menuOpen = false; // 設定を開いているか（覚えない。ページを開いたときは閉じた状態）

  // ---------- リンク（枠の ?view=goods&wish=id.個数,…。1個なら .個数 を省く） ----------
  // アプリの枠（このページの1つ上）を開き、枠の nav.js がグッズの表示へ wish を渡す（assets/js/config.js の nav の pass）
  // パッケージ版（file://）では、ほかの人も開けるよう公開のURL（util.js の appUrl）にする
  const params = new URLSearchParams(location.search);
  function shareUrl() {
    const u = TT_UTIL.file ? new URL(TT_UTIL.appUrl) : new URL("../", location.href);
    const q = new URLSearchParams({ view: "goods" });
    const list = Object.entries(wish).map(([id, n]) => encodeURIComponent(id) + (n === 1 ? "" : `.${n}`));
    return `${u.href}?${q}&wish=${list.join(",")}`;
  }
  // リンクの wish を読む（{ id: 個数 } と、データに無い品の数）
  function parseWish(v) {
    const got = {};
    let missing = 0;
    for (const part of v.split(",").filter(Boolean)) {
      const i = part.lastIndexOf(".");
      const id = i > 0 ? part.slice(0, i) : part;
      const n = i > 0 ? parseInt(part.slice(i + 1), 10) : 1;
      if (!goodsBy.has(id)) missing++;
      else if (n >= 0) got[id] = Math.min(99, n);
    }
    return { got, missing };
  }

  // ---------- 並べ替え ----------
  const byPrice = (a, b) => (b.price ?? -1) - (a.price ?? -1);
  const byWhere = (a, b) => {
    const wa = C.whereOf(a);
    const wb = C.whereOf(b);
    return wa.order - wb.order || wa.sub - wb.sub;
  };
  // 情報元のタグは、企業ブースにまとまる品だけ（公式物販などにも出る品には付けない）
  const tagOpts = (g) => ({ src: !g.floor && !!g.booth });
  const byTags = (a, b) => C.byTags({ src: true })(a, b);
  // タグの名前と色（catalog.js の tagHtml と同じ決まり。タグの無いまとまりは「タグなし」）
  const tagName = (k) => (!k ? TEXT.noTag : k === "maker" || k === "official" ? C.TEXT.tags[k] : D.places[k] ?? k);
  const tagKind = (k) => (!k ? "" : k === "maker" || k === "official" || k in D.places ? k : "note");
  // まとまり（[{ head: 見出しの文字, key: まとめたタグ（タグでまとめたときだけ。中の品には出さない）, kind: 見出しの帯の色（そのタグの色。goods.css の .tag--○○）, items }]）。
  // まとめ方で分け、まとまりの順はタグなら TAG_ORDER、ブースならブースの順。中は並び順で並べる。
  // map は { id: 個数 }（既定は今のリスト。リンクから読み込む前のプレビューでも使う）
  function groupsOf(map = wish) {
    const within = sort === "price" ? (a, b) => byPrice(a, b) || byWhere(a, b) || byTags(a, b) : (a, b) => byWhere(a, b) || byTags(a, b) || byPrice(a, b);
    const keyOf = group === "tag" ? (g) => C.tagKeys(g, tagOpts(g))[0] ?? "" : (g) => C.whereOf(g).label;
    const groups = new Map();
    for (const id of Object.keys(map)) {
      const g = goodsBy.get(id);
      groups.set(keyOf(g), [...(groups.get(keyOf(g)) ?? []), g]);
    }
    const order = ([k, list]) => {
      if (group === "tag") return k ? C.rank(k) : Infinity;
      const w = C.whereOf(list[0]);
      return w.order * 10000 + w.sub;
    };
    return [...groups]
      .sort((a, b) => order(a) - order(b))
      .map(([k, list]) => ({ head: group === "tag" ? tagName(k) : k, key: group === "tag" ? k : "",kind: group === "tag" ? tagKind(k) : "", items: list.sort(within) }));
  }
  const totals = (map = wish) => {
    let n = 0;
    let sum = 0;
    let unpriced = 0;
    for (const [id, q] of Object.entries(map)) {
      const g = goodsBy.get(id);
      n += q;
      if (g.price == null) unpriced += q;
      else sum += g.price * q;
    }
    return { n, sum, unpriced };
  };

  // ---------- 浮かぶボタンとリスト（dialog） ----------
  const $fab = document.createElement("button");
  $fab.type = "button";
  $fab.className = "wishfab";
  const $dlg = document.createElement("dialog");
  $dlg.className = "wishlist";
  $dlg.setAttribute("aria-label", TEXT.title);
  const $print = document.createElement("div");
  $print.className = "wishprint";
  $print.id = "wishPrint";
  document.body.append($fab, $dlg, $print);
  const $panel = document.getElementById("wish"); // 2カラムの左カラム（常時表示）。CSSが狭い画面では隠す
  const $handle = document.querySelector("#drawer .drawer__handle"); // 左カラムの見出し（「設定・保存」もここに置く）
  const wide = window.matchMedia("(min-width: 641px)");
  // 左カラムに出しているか（2カラム。goods.cssの.side-wishと同じ条件。スタイルを測らずに分かるようにしている）
  const inPanel = () => !!$panel && wide.matches;

  const short = (g) => C.short(g.name);
  function rowHtml(g, showWhere, skip) {
    const q = wish[g.id];
    const name = short(g);
    // ゴミ箱・タグ・品名・値段と個数の4列（wishlist.css の .wishlist__body--list。列の幅はリスト全体でそろえる）。個数は0まで減らせて、リストから外すのはゴミ箱
    return `<li class="wishitem">
      ${showWhere ? `<p class="wishitem__where">${esc(C.whereOf(g).label)}</p>` : ""}
      <button type="button" class="wishitem__del" data-remove="${esc(g.id)}" aria-label="${esc(TEXT.remove(name))}">${TRASH}</button>
      <span class="wishitem__tags">${C.tagsOf(g, { ...tagOpts(g), skip })}</span>
      <p class="wishitem__name">${esc(name)}</p>
      <div class="wishitem__buy">
        <span class="wishitem__price">${g.price == null ? esc(TEXT.noPrice) : `${g.unit ? `<small>${esc(g.unit)}</small>` : ""}${yen(g.price)}`}</span>
        <span class="wishitem__qty">
          <button type="button" data-qty="-1" data-id="${esc(g.id)}" aria-label="${esc(TEXT.minus(name))}"${q > 0 ? "" : " disabled"}>−</button>
          <b>${q}</b>
          <button type="button" data-qty="1" data-id="${esc(g.id)}" aria-label="${esc(TEXT.plus(name))}">＋</button>
        </span>
      </div>
    </li>`;
  }
  // まとまりごとに見出しと小計。タグでまとめて、まとまりの中のブースが2つ以上のときは、前の品とブースが変わったところにブースを書く。
  // row(g, showWhere, skip) は1行の HTML（skip は見出しと同じで出さないタグ）、map は個数（小計に使う）。リストとリンクのプレビューで共通
  const subOf = (list, map) => list.reduce((n, g) => n + (g.price ?? 0) * map[g.id], 0);
  function listHtml(row = rowHtml, map = wish) {
    return groupsOf(map)
      .map((gr) => {
        let prev = null;
        const many = new Set(gr.items.map((g) => C.whereOf(g).label)).size > 1;
        const rows = gr.items.map((g) => {
          const label = C.whereOf(g).label;
          const html = row(g, group === "tag" && many && label !== prev, gr.key);
          prev = label;
          return html;
        });
        return `<section class="wishgroup">
          <h3 class="wishgroup__head${gr.kind ? ` tag--${esc(gr.kind)}` : ""}"><span>${esc(gr.head)}</span><span>${yen(subOf(gr.items, map))}</span></h3>
          <ul class="wishgroup__items">${rows.join("")}</ul>
        </section>`;
      })
      .join("");
  }
  const optHtml = (attr, label, list, now) =>
    `<div class="wishlist__opt"><span>${esc(label)}</span><div class="chips" role="group" aria-label="${esc(label)}">${Object.entries(list)
      .map(([k, v]) => `<button type="button" class="chip" data-${attr}="${k}" aria-pressed="${k === now}">${esc(v)}</button>`)
      .join("")}</div></div>`;
  function renderDialog() {
    const gs = Object.keys(wish);
    const t = totals();
    const html = `<div class="wishlist__inner">
      <header class="wishlist__head">
        <div class="wishlist__bar">
          <h2 class="wishlist__title">${esc(TEXT.title)}</h2>
          <button type="button" class="chip wishlist__menubtn" data-menu aria-expanded="${menuOpen}">${esc(TEXT.menu)}</button>
        </div>
        <button type="button" class="wishlist__close" data-close aria-label="${esc(TEXT.close)}"></button>
      </header>
      <div class="wishlist__menu"${menuOpen ? "" : " hidden"}>
        <div class="wishlist__opts">
          ${optHtml("group", TEXT.groupLabel, TEXT.groups, group)}${optHtml("sort", TEXT.sortLabel, TEXT.sorts, sort)}
          <div class="wishlist__opt"><span>${esc(TEXT.viewLabel)}</span><div class="chips" role="group" aria-label="${esc(TEXT.viewLabel)}">
            <button type="button" class="chip" data-tags aria-pressed="${showTags}">${esc(TEXT.tagsToggle)}</button>
            <button type="button" class="chip" data-full aria-pressed="${full}">${esc(TEXT.full)}</button>
          </div></div>
        </div>
        <div class="wishlist__actions">
          <button type="button" class="wishlist__clear" data-clear${gs.length ? "" : " disabled"}>${esc(TEXT.clear)}</button>
          <button type="button" class="wishlist__copy" data-copy${gs.length ? "" : " disabled"}>${esc(TEXT.copy)}</button>
          <button type="button" class="wishlist__print" data-print${gs.length ? "" : " disabled"}>${esc(TEXT.print)}</button>
          <button type="button" class="wishlist__print wishlist__image" data-image${gs.length ? "" : " disabled"}>${esc(TEXT.image)}</button>
        </div>
      </div>
      <div class="wishlist__body wishlist__body--list${showTags ? "" : " is-notags"}">${gs.length ? listHtml() : `<div class="wishlist__empty">${EMPTY_ART}<p>${esc(TEXT.empty)}</p></div>`}</div>
      <footer class="wishlist__foot">
        <p class="wishlist__total"><span>${esc(TEXT.total)} ${esc(TEXT.count(t.n))}</span><b>${yen(t.sum)}</b></p>
        ${t.unpriced ? `<p class="wishlist__note">${esc(TEXT.noPriceNote(t.unpriced))}</p>` : ""}
      </footer>
    </div>`;
    $dlg.innerHTML = html;
    if ($panel) {
      $panel.innerHTML = html;
      // 2カラムでは「設定・保存」を左カラムの見出し（名前の右端）に移す（リストの見出しの行は出さない。goods.css）
      if ($handle) {
        $handle.querySelector("[data-menu]")?.remove();
        $handle.append($panel.querySelector("[data-menu]"));
      }
    }
  }
  // リストを見せる：左カラムがあるときは出ているので何もせず、無いときはdialogで開く
  const openList = () => {
    renderDialog();
    if (!inPanel() && !$dlg.open) $dlg.showModal();
  };

  // 品の行の♡と、浮かぶボタンの件数・合計を今のリストに合わせる
  // id を渡すと、その品の♡だけ直す（全部の♡を書き直さない）。渡さないときは全部
  function refresh(id) {
    const sel = id == null ? ".wish[data-wish]" : `.wish[data-wish="${CSS.escape(id)}"]`;
    document.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.wish in wish)));
    const t = totals();
    // 何も入れていないときは「ほしいものリスト」、入れたら件数と合計だけ（2行。読み上げにはリストの名前も付ける）。
    // 「ほしいものリスト」は入れたあとも見えないまま重ねておき、ボタンの幅を変えない
    $fab.innerHTML = `<span class="wishfab__icon" aria-hidden="true"></span><span class="wishfab__body"><span class="wishfab__label">${esc(TEXT.title)}</span>${
      t.n ? `<span class="wishfab__nums"><span>${esc(TEXT.count(t.n))}</span><span>${yen(t.sum)}</span></span>` : ""
    }</span>`;
    if (t.n) $fab.setAttribute("aria-label", `${TEXT.title} ${TEXT.count(t.n)} ${yen(t.sum)}`);
    else $fab.removeAttribute("aria-label");
    $fab.classList.toggle("is-empty", !t.n);
    if ($dlg.open || inPanel()) renderDialog(); // 見えていないリストは作り直さない（見えるようになったとき作る）
  }
  // 個数 0 はリストに残す。q が null なら外す
  const setQty = (id, q) => {
    if (q == null) delete wish[id];
    else wish[id] = Math.max(0, q);
    save();
    refresh(id);
  };

  // ---------- 操作 ----------
  // ♡はどの一覧の行でも（あとから描き直した行でも）効くように、ページ全体で受ける。押すと入れる（1個）／外す
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest(".wish[data-wish]");
    if (!b) return;
    ev.preventDefault();
    ev.stopPropagation(); // カードの見出しの開け閉め・マップへの移動などに渡さない
    setQty(b.dataset.wish, b.dataset.wish in wish ? null : 1);
  });
  $fab.addEventListener("click", () => {
    openList();
    preloadLibs();
  });
  const onListClick = (ev) => {
    if (ev.target === $dlg || ev.target.closest("[data-close]")) return $dlg.close(); // 外側（うしろの暗いところ）か × で閉じる
    const q = ev.target.closest("[data-qty]");
    if (q) return setQty(q.dataset.id, (wish[q.dataset.id] ?? 0) + Number(q.dataset.qty));
    const del = ev.target.closest("[data-remove]");
    if (del) return setQty(del.dataset.remove, null);
    if (ev.target.closest("[data-menu]")) {
      menuOpen = !menuOpen;
      return renderDialog();
    }
    if (ev.target.closest("[data-tags]")) {
      showTags = !showTags;
      try {
        localStorage.setItem(TAGS_KEY, showTags ? "on" : "off");
      } catch {}
      return renderDialog();
    }
    // 全画面：dialogを画面いっぱいに広げる（左カラムに出ているときはdialogを全画面で開き、やめたら閉じて左カラムに戻る）
    if (ev.target.closest("[data-full]")) {
      full = !full;
      $dlg.classList.toggle("is-full", full);
      renderDialog();
      if (full && !$dlg.open) $dlg.showModal();
      else if (!full && inPanel()) $dlg.close();
      return;
    }
    const o = ev.target.closest("[data-group], [data-sort]");
    if (o) {
      if (o.dataset.group) group = o.dataset.group;
      else sort = o.dataset.sort;
      try {
        localStorage.setItem(GROUP_KEY, group);
        localStorage.setItem(SORT_KEY, sort);
      } catch {}
      return renderDialog();
    }
    if (ev.target.closest("[data-clear]") && confirm(TEXT.clearConfirm)) {
      wish = {};
      save();
      return refresh();
    }
    const c = ev.target.closest("[data-copy]");
    if (c) return copyLink(c);
    if (ev.target.closest("[data-print]")) printList();
    const im = ev.target.closest("[data-image]");
    if (im) saveImage(im);
  };
  $dlg.addEventListener("click", onListClick);
  // 閉じたら全画面もやめる（次に開くときはふつうの大きさ）
  $dlg.addEventListener("close", () => {
    if (!full) return;
    full = false;
    $dlg.classList.remove("is-full");
    if ($panel) renderDialog();
  });
  $panel?.addEventListener("click", onListClick);
  $handle?.addEventListener("click", onListClick);
  // リンクコピー（できないブラウザでは、選んでコピーできる欄で見せる）
  async function copyLink($b) {
    const url = shareUrl();
    try {
      await navigator.clipboard.writeText(url);
      $b.textContent = TEXT.copied;
      setTimeout(() => ($b.textContent = TEXT.copy), 2000);
    } catch {
      prompt(TEXT.copyPrompt, url);
    }
  }
  // ほかのページ（カレンダーの中のもう1つの iframe・別のタブ）で変えたら合わせる
  window.addEventListener("storage", (ev) => {
    if (ev.key !== KEY) return;
    wish = load();
    refresh();
  });

  // ---------- PDF（印刷） ----------
  // ライブラリを SRI 付きで読み込む。失敗したら覚えず、次に押したときにもう一度試す。QR コードと画像で保存で共通
  // パッケージ版（file://）は同梱のファイルを読む（util.js の loadLib）
  const loadLib = (src, sri, name) => {
    let p = null;
    return () =>
      (p ??= window[name]
        ? Promise.resolve(window[name])
        : TT_UTIL.loadLib("script", src, sri).then(
            () => window[name],
            (e) => {
              p = null;
              throw e;
            }
          ));
  };
  const loadQr = loadLib(QR_SRC, QR_SRI, "qrcode");
  // QR コードの SVG（ライブラリを3秒待っても読めなければ、QR コード無しで印刷する）
  async function qrSvg(url) {
    try {
      const qrcode = await Promise.race([loadQr(), new Promise((_, ng) => setTimeout(ng, 3000))]);
      const qr = qrcode(0, "M");
      qr.addData(url);
      qr.make();
      return qr.createSvgTag(4, 0);
    } catch {
      return "";
    }
  }
  // 印刷用の表（#wishPrint）を作る。PDF（印刷）と画像の両方がこれを使う。
  // 右上にリストを開くリンクと QR コード（PDF に保存してもリンクは押せる）
  async function buildPrint() {
    const url = shareUrl();
    const qr = await qrSvg(url);
    const t = totals();
    const name = D.event?.name ?? "";
    // まとまりごとに見出しの行（小計つき）と品の行。ブースでまとめたときは見出しがブースなので、売り場の列を出さない。
    // タグでまとめたときは、見出しの行の背景をそのタグの薄い色にする（goods.css の --tag-bg）
    const showWhere = group === "tag";
    const cols = TEXT.printCols.filter((_, i) => showWhere || i !== 1);
    const row = (g, skip) => {
      const q = wish[g.id];
      return `<tr>
          <td class="wishprint__check">□</td>
          ${showWhere ? `<td>${esc(C.whereOf(g).label)}</td>` : ""}
          <td>${C.tagsOf(g, { ...tagOpts(g), skip })}${esc(short(g))}</td>
          <td class="wishprint__num">${g.price == null ? esc(TEXT.noPrice) : `${g.unit ? esc(g.unit) : ""}${yen(g.price)}`}</td>
          <td class="wishprint__num">${q}</td>
          <td class="wishprint__num">${g.price == null ? "" : yen(g.price * q)}</td>
        </tr>`;
    };
    const bodies = groupsOf()
      .map(
        (gr) => `<tbody>
          <tr class="wishprint__group${gr.kind ? ` tag--${esc(gr.kind)}` : ""}"><td colspan="${cols.length - 1}">${esc(gr.head)}</td><td class="wishprint__num">${yen(subOf(gr.items, wish))}</td></tr>
          ${gr.items.map((g) => row(g, gr.key)).join("")}
        </tbody>`
      )
      .join("");
    $print.innerHTML = `<header class="wishprint__head">
        <div>
          <h1>${esc(TEXT.printTitle(name))}</h1>
          <p class="wishprint__meta">${esc(TEXT.printMade(new Date()))}　${esc(TEXT.printOrder(TEXT.groups[group], TEXT.sorts[sort]))}</p>
        </div>
        <div class="wishprint__share">
          ${qr ? `<div class="wishprint__qr">${qr}</div>` : ""}
          <p>${esc(TEXT.printLink)}<br><a href="${esc(url)}">${esc(TEXT.printOpen)}</a></p>
        </div>
      </header>
      <table>
        <thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        ${bodies}
        <tfoot><tr><td></td><td colspan="${cols.length - 3}">${esc(TEXT.total)}${t.unpriced ? `（${esc(TEXT.noPriceNote(t.unpriced))}）` : ""}</td><td class="wishprint__num">${t.n}</td><td class="wishprint__num">${yen(t.sum)}</td></tr></tfoot>
      </table>
      <p class="wishprint__note">${esc(TEXT.printNote(name))}</p>`;
  }
  // リストを閉じてから印刷する。ファイル名に使われるので、印刷のあいだだけページのタイトルを変える
  async function printList() {
    await buildPrint();
    $dlg.close();
    const title = document.title;
    document.title = TEXT.printFile(D.event?.name ?? "");
    window.addEventListener("afterprint", () => (document.title = title), { once: true });
    window.print();
  }

  // ---------- 画像で保存 ----------
  // PDF（印刷）と同じ表（buildPrint）を、画面の外に A4 の幅で出して html2canvas で写し、PNG にする（wishlist.css の .wishprint.is-capture）。
  // できた画像はそのまま画面に出し、長押し（パソコンは右クリック）で保存してもらう（共有シートは、ホーム画面に追加した PWA でうまく動かないため）。パソコン向けにダウンロードのボタンも置く
  const loadH2c = loadLib(H2C_SRC, H2C_SRI, "html2canvas");
  async function saveImage($b) {
    $b.disabled = true;
    try {
      const [h2c] = await Promise.all([loadH2c(), buildPrint(), document.fonts?.ready]);
      $print.classList.add("is-capture");
      const canvas = await h2c($print, { scale: 2, backgroundColor: "#ffffff", logging: false });
      // data URL にする（iPhone で長押しの「写真に保存」が確実に出るように）
      showImage(canvas.toDataURL("image/png"), `${TEXT.printFile(D.event?.name ?? "")}.png`);
    } catch {
      alert(TEXT.imageFail);
    } finally {
      $print.classList.remove("is-capture");
      $b.disabled = false;
    }
  }

  // 画像を出す（リストの上に重ねる。× か外側で閉じるとリストに戻る）
  function showImage(src, name) {
    const $img = document.createElement("dialog");
    $img.className = "wishlist wishimg";
    $img.setAttribute("aria-label", TEXT.image);
    $img.innerHTML = `<div class="wishlist__inner">
      <header class="wishlist__head">
        <h2 class="wishlist__title">${esc(TEXT.image)}</h2>
        <button type="button" class="wishlist__close" data-close aria-label="${esc(TEXT.close)}"></button>
      </header>
      <p class="wishimg__note">${esc(TEXT.imageNote)}</p>
      <div class="wishlist__body wishimg__body"><img src="${src}" alt="${esc(TEXT.imageAlt)}"></div>
      <div class="wishlist__actions wishimg__actions"><a class="wishlist__print" href="${src}" download="${esc(name)}">${esc(TEXT.download)}</a></div>
    </div>`;
    document.body.append($img);
    $img.addEventListener("click", (ev) => {
      if (ev.target === $img || ev.target.closest("[data-close]")) $img.close();
    });
    $img.addEventListener("close", () => $img.remove());
    $img.showModal();
  }

  // ---------- リンクから読み込む ----------
  // ?wish= 付きで開いたとき。今のリストが空ならそのまま入れてリストを開き、空でなければ合わせるか置き換えるかを選ぶ。どちらでも URL から wish を消す
  function importFromUrl() {
    const v = params.get("wish");
    if (v == null) return;
    const u = new URL(location.href);
    u.searchParams.delete("wish");
    history.replaceState(null, "", u);
    const { got, missing } = parseWish(v);
    const ids = Object.keys(got);
    if (!ids.length) return;
    const apply = (mode) => {
      if (mode === "replace") wish = { ...got };
      else if (mode === "merge") for (const id of ids) wish[id] = Math.max(wish[id] ?? 0, got[id]); // 同じリンクを2回読んでも増えないよう、多い方
      else return;
      save();
      refresh();
      openList();
    };
    if (!Object.keys(wish).length) return apply("replace");
    // プレビュー：リンクの品を、リストと同じまとめ方・並び順（listHtml）で並べる。タグ・値段・個数を出し、今のリストに入っている品は品名のあとに薄く「リストに○」（縦を詰めるため、値段と個数は1段）
    const t = totals(got);
    const previewRow = (g, showWhere, skip) => `<li class="wishitem wishitem--preview">
        ${showWhere ? `<p class="wishitem__where">${esc(C.whereOf(g).label)}</p>` : ""}
        <p class="wishitem__name">${C.tagsOf(g, { ...tagOpts(g), skip })}${esc(short(g))}${g.id in wish ? `<span class="wishitem__have">${esc(TEXT.importHave(wish[g.id]))}</span>` : ""}</p>
        <p class="wishitem__buy"><span class="wishitem__price">${g.price == null ? esc(TEXT.noPrice) : `${g.unit ? `<small>${esc(g.unit)}</small>` : ""}${yen(g.price)}`}</span><span class="wishitem__n">×${got[g.id]}</span></p>
      </li>`;
    const preview = listHtml(previewRow, got);
    const $ask = document.createElement("dialog");
    $ask.className = "wishlist wishask";
    $ask.setAttribute("aria-label", TEXT.importTitle);
    $ask.innerHTML = `<div class="wishlist__inner">
      <header class="wishlist__head"><h2 class="wishlist__title">${esc(TEXT.importTitle)}</h2></header>
      <div class="wishask__lead">
        <p>${esc(TEXT.importLead(ids.length, t.n))}</p>
        ${missing ? `<p class="wishlist__note">${esc(TEXT.importMissing(missing))}</p>` : ""}
      </div>
      <div class="wishlist__body">${preview}</div>
      <div class="wishlist__foot">
        <p class="wishlist__total"><span>${esc(TEXT.total)} ${esc(TEXT.count(t.n))}</span><b>${yen(t.sum)}</b></p>
        ${t.unpriced ? `<p class="wishlist__note">${esc(TEXT.noPriceNote(t.unpriced))}</p>` : ""}
      </div>
      <div class="wishlist__actions wishask__actions">
        <button type="button" class="wishlist__print" data-imp="merge">${esc(TEXT.importMerge)}</button>
        <button type="button" class="wishlist__copy" data-imp="replace">${esc(TEXT.importReplace)}</button>
        <button type="button" class="wishlist__clear" data-imp="cancel">${esc(TEXT.importCancel)}</button>
      </div>
    </div>`;
    document.body.append($ask);
    $ask.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-imp]");
      if (!b) return;
      $ask.close();
      $ask.remove();
      apply(b.dataset.imp);
    });
    $ask.showModal();
  }

  // PDF・画像を作るときに待たないよう、先に読み込んでおく（sw.jsが保存するので、一度読めばオフラインでも使える）
  const preloadLibs = () => {
    loadQr().catch(() => {});
    loadH2c().catch(() => {});
  };
  wide.addEventListener("change", () => {
    if ($dlg.open && inPanel()) $dlg.close(); // 広くなったら、開いているdialogは閉じる（左カラムに常時表示しているため）
    if (inPanel()) {
      renderDialog();
      preloadLibs();
    }
  });
  refresh();
  if (inPanel()) preloadLibs();
  importFromUrl();
};
