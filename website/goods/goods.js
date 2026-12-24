// グッズ（goods/index.html）
// 年のデータ（全ページ共通の ../assets/2027/data.js の window.TT_YEAR）を、データの整理（../assets/js/catalog.js）で分け、売り場（公式物販・企業ブース・ライブ物販）ごとのカードにして並べる。最後に会場の売り場・設備の説明を置く。
// 2カラム（641px〜）は左にほしいものリスト（wishlist.js）、右に一覧。
// 会場マップは別のページ（../map/）。カレンダーのサイドバーでは、どちらも iframe で開く（nav.js）。
// マップのブースを押すとグッズの一覧のそのカードへ、カードの番号を押すとマップでそのブースを示す（ページをまたぐので、親の nav.js が取り次ぐ。下の「ページどうしのやりとり」）
(() => {
  const Y = window.TT_YEAR;
  if (!Y) return;
  const G = Y.goods;
  const M = Y.map;
  // カレンダーのサイドバーから iframe で開いたとき（?embed=1。カレンダーの nav.js。.is-embed は ../assets/js/embed.js が付ける）
  const EMBED = new URLSearchParams(location.search).has("embed");

  const C = window.TT_CATALOG(Y);
  const { esc } = window.TT_UTIL; // 共通の ../assets/js/util.js
  const { norm, onSale, officialGoods, liveGoods, popupGoods, foodGoods, looseGoods, boothsOf, goodsAt,noticeBy, KIND_THEME, boothInfo, boothText, byTags, tag, tagsOf } = C;

  const TEXT = {
    all: "すべて",
    search: "商品名・会社名でさがす",
    leads: {
      booth: "企業独自のお品書きに乗る商品をまとめています。左端のブース番号を押すとマップに飛びます。",
    },
    // カードの中の見出し
    kinds: { sale: "販売", intro: "公式掲載", exhibit: "展示・体験", gift: "配布・特典" },
    noPrice: "価格未掲載",
    notSold: "会場では販売なし",
    officialLink: "公式のグッズページ",
    loose: "売り場の記載がないグッズ",
    showOnMap: (name) => `${name}をマップで見る`,
    wish: "ほしいものリストに入れる",
    liveNone: "グッズはまだ載せていません。",
    empty: "見つかりませんでした。ほかのことばでさがすか、「すべて」を押してしぼり込みを外してみてください。",
    // 2カラムの左の列のほしいものリストの見出し
    drawer: "ほしいものリスト",
    updated: (date) => `データ：${date}時点の公式サイト`,
    disclaimer:
      "本ページは非公式です。\nこのページの問い合わせはx.com/realryo1にお願いします。\n情報の正確性には留意していますが、最終的な判断は利用者が行ってください。",
    sources: "出典",
    gacha: "ガチャ（仮）",
  };

  const $ = (id) => document.getElementById(id);
  const br = (s) => esc(s).replace(/\n/g, "<br>");
  const dateOf = (s) => s.split("-").map(Number);
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  // 2カラムにする幅。goods.css・wishlist.css と合わせる
  const twoCol = matchMedia("(min-width: 641px)");

  // ---------- ページどうしのやりとり ----------
  // カレンダーの中（iframe）では、親（nav.js）にメッセージを送ってマップのページに切り替えてもらい、マップのページへ取り次いでもらう。
  //   送る：{ type: "map", id }（マップに切り替えてそのブースを示す）／{ type: "select", id }（切り替えずに、マップでそのブースを選んでおく）／
  //         { type: "hits", hits, active }（しぼり込みの結果。マップで濃く出す）／{ type: "ready" }（読み込み終わり）
  //   受ける：{ type: "card", id }（マップのブースを押したとき。そのカードへ）
  // マップのページ（../map/map.js）は、{ type: "booth", id } を送り、{ type: "pick", id, show }・{ type: "hits", … } を受ける。
  // 親が無いとき（このページを直接開いたとき）は、マップのページを、ブースの番号つきのハッシュ（#booth-○○）で開く
  const TALK = "booth"; // nav.js・../map/map.js と合わせる（グッズとマップのやりとりの名前）
  const embedded = EMBED && parent !== window;
  const tell = (msg) => parent.postMessage({ sm27: TALK, ...msg }, TT_UTIL.msgOrigin);
  const toMap = (id) => {
    if (embedded) return tell({ type: "map", id });
    const url = TT_UTIL.pageUrl("../map/");
    url.search = location.search;
    url.hash = id ? `#booth-${id}` : "";
    location.assign(url);
  };
  const listen = (handlers) =>
    addEventListener("message", (ev) => {
      const m = ev.data;
      if (!TT_UTIL.sameOrigin(ev) || ev.source !== parent || m?.sm27 !== TALK) return;
      handlers[m.type]?.(m);
    });

  // 企業ブースのカードは、すべてのブース（マップのブースを押したときに移る先）
  const booths = G.booths;
  // 売り場のボタンの点数は売り場ごとに数える。「すべて」は、複数の売り場に出る品も1点
  const boothSale = G.items.filter((g) => boothsOf(g).length && onSale(g));
  const COUNT = { official: officialGoods.length, booth: boothSale.length, live: liveGoods.length, popup: popupGoods.length, food: foodGoods.length, loose: looseGoods.length };
  const TOTAL = new Set([...officialGoods, ...boothSale, ...liveGoods, ...popupGoods, ...foodGoods, ...looseGoods]).size;

  // ---------- 品の行 ----------
  // 品の1行：左に品名とタグ（折り返す）、右に値段。グッズの行（wish にグッズの id）は、左端の箇条書きの印をほしいものの♡にする（wishlist.js が押したときと見た目を受け持つ）。data-text は検索用（品名・会社名・ブース名）
  const priceOf = (g) => (g.price == null ? "" : `<span class="price">${g.unit ? `<small>${esc(g.unit)}</small>` : ""}${C.yen(g.price)}</span>`);
  const wishBtn = (id) => `<button type="button" class="wish" data-wish="${esc(id)}" aria-pressed="false" aria-label="${esc(TEXT.wish)}"></button>`;
  const itemRow = (text, body, price = "", mod = "", wish = "") =>
    `<li class="item${mod}${wish ? " item--wish" : ""}" data-text="${esc(norm(text))}">${wish ? wishBtn(wish) : ""}<span class="item__body">${body}</span>${price}</li>`;
  // 品名はリンクにしない（情報元へはブースのカードのリンクから）
  const goodsName = (g) => `<span class="item__name">${esc(C.short(g.name))}</span>`;
  // b はブースのカードの行のときのそのブース（会社名・ブース名でも探せるようにする）
  const goodsText = (g, b) => `${g.name}|${g.maker}|${b ? boothText(b) : ""}`;
  // 売る品。opts は catalog.js の tagKeys と同じ（src: 情報元のタグを付ける、here: 出さない売り場）
  const goodsRow = (g, opts, b) => itemRow(goodsText(g, b), tagsOf(g, opts) + goodsName(g), priceOf(g), "", g.id);
  // ブースで売る品（情報元のタグ付き）
  const boothRow = (g, b) => goodsRow(g, { src: true }, b);
  // ブースで展示だけする品（会場では売らない）。ほかで売るなら、その売り場のタグ（空港など）を付け、どこでも売らないなら「会場では販売なし」
  const showRow = (g, b) => itemRow(goodsText(g, b), (g.places.length ? "" : tag("no", TEXT.notSold)) + tagsOf(g) + goodsName(g), priceOf(g), "", g.id);
  // 品名・展示・配布などの文だけの行（値段は公式に無い）
  const textRow = (t, { note = "", b } = {}) =>
    itemRow(`${t}|${b ? boothText(b) : ""}`, `<span class="item__name">${esc(t)}</span>`, note ? `<span class="price price--none">${esc(note)}</span>` : "", " item--text");
  // カードの中の見出しと品のまとまり（色は中身の種類ごと。catalog.js の KIND_THEME）
  const block = (kind, rows) =>
    rows.length ? `<div class="block theme-${KIND_THEME[kind]}"><h4 class="sub">${TEXT.kinds[kind]}</h4><ul class="items">${rows.join("")}</ul></div>` : "";
  const md = (s) => s.split("-").slice(1).map(Number).join("/");
  const linkList = (links = []) =>
    links.length
      ? `<div class="links">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}${l.date ? `（${md(l.date)}）` : ""} ↗</a>`).join("")}</div>`
      : "";

  // ---------- カード ----------
  // カードは開け閉めできる（details.fold。goods.css）。初めは閉じていて、選んだ・しぼった・さがしたときに開く（fold）。
  // 見出しの中のブースの番号を押したときは開け閉めしない（summary の中のボタン・リンクは、それ自体として働くため）
  // title はカードの名前、sub は名前の下の行（会社名など）、before は名前の左（ブースの番号）。件数は名前の行のすぐ右（公式物販の見出しと同じ位置）。open で初めから開いておく
  const foldCard = ({ theme, title, sub = "", before = "", body, n = 0, id = "", no = id, cls = "", open = false }) =>
    `<details class="card fold${cls} theme-${theme}"${id ? ` id="${esc(id)}" data-no="${esc(no)}"` : ""}${open ? " open" : ""}>
      <summary class="card__head">${before}<div class="card__title"><h3 class="card__name">${esc(title)}${n ? `<span class="fold__n">${C.TEXT.count(n)}</span>` : ""}</h3>${sub}</div></summary>
      ${body}
    </details>`;

  // 出展ブースのカード：リンク（見出しのすぐ下。企業のお品書き・告知を先に）、販売（公式の一覧に載る品が先。情報元のタグ付き）・公式掲載（公式のブース紹介にある品名）・展示・体験・配布・特典、補足。
  // 番号は、押すとマップでそのブースを示すボタン
  function boothCard(b) {
    const gs = goodsAt.get(b.no) ?? [];
    return foldCard({
      theme: boothInfo.get(b.no).theme,
      id: `booth-${b.no}`,
      no: b.no,
      n: C.saleOf(b.no).length,
      before: `<button type="button" class="booth-no" data-map="${esc(b.no)}" aria-label="${esc(TEXT.showOnMap(C.boothName(b)))}">${esc(C.boothLabel(b))}</button>`,
      title: b.name,
      sub: b.org ? `<p class="card__org">${esc(b.org)}</p>` : "",
      body: `${linkList([...C.notices.filter((n) => n.booth === b.no), ...(b.links ?? [])])}
        ${block("sale", C.saleOf(b.no).map((g) => boothRow(g, b)))}
        ${block("intro", (b.more ?? []).map((t) => textRow(t, { note: TEXT.noPrice, b })))}
        ${block("exhibit", [...gs.filter((g) => !onSale(g)).map((g) => showRow(g, b)),...(b.shows ?? []).map((t) => textRow(t, { b }))])}
        ${block("gift", (b.gifts ?? []).map((t) => textRow(t, { b })))}
        ${[...(C.eventOf(b) ? [C.whenOf(C.eventOf(b))] : []), ...(b.notes ?? [])].map((t) => `<p class="note">${esc(t)}</p>`).join("")}`,
    });
  }

  // 公式物販：1枚のカードに、グッズを会社ごとにまとめる（ブースではないため）。見出しはグラデーション（.official）。説明はデータの spots.official.lead
  function officialCard() {
    if (!officialGoods.length) return "";
    const spot = M.spots?.official ?? {};
    const url = G.officialGoods ?? noticeBy.get("official")?.url;
    return `<details class="card official theme-gold" id="booth-official" data-no="official">
      <summary class="official__head">
        <span class="official__title">${esc(spot.title ?? C.TEXT.at.official)}</span>
        <span class="official__count">${C.TEXT.count(officialGoods.length)}</span>
      </summary>
      <div class="official__body">
        <p class="note">${esc(spot.lead ?? "")}${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(TEXT.officialLink)} ↗</a>` : ""}</p>
        ${[...C.groupBy(officialGoods, (g) => g.maker)].map(([m, gs]) => `<h4 class="official__maker">${esc(m)}</h4><ul class="items">${gs.sort(byTags()).map((g) => goodsRow(g)).join("")}</ul>`).join("")}
      </div>
    </details>`;
  }

  // 売り場の記載がないグッズ。説明はデータの looseLead
  function looseCard() {
    if (!looseGoods.length) return "";
    return foldCard({
      theme: "indigo",
      id: "booth-loose",
      no: "loose",
      cls: " loose",
      n: looseGoods.length,
      title: TEXT.loose,
      body: `<p class="note">${esc(G.looseLead ?? "")}</p><ul class="items theme-pink">${[...looseGoods].sort(byTags()).map((g) => goodsRow(g)).join("")}</ul>`,
    });
  }

  // ライブ物販：売り場・販売方法が分からないうちは、そのことを書いておく（データの live）。
  // event があれば先頭に会場と日付（予定から）、notices（情報元の id）のリンクを先に出す
  function liveCard() {
    if (!G.live && !liveGoods.length) return "";
    const V = G.live ?? {};
    const ev = C.eventOf(V);
    return foldCard({
      theme: "violet",
      id: "booth-live",
      no: "live",
      open: !!V.open,
      n: liveGoods.length,
      title: V.title ?? C.TEXT.at.live,
      body: `${[...(ev ? [`会場：${ev.place}　${C.daysText(ev.days)}`] : []), ...(V.lines ?? []), ...(V.status ?? [])].map((t) => `<p class="note">${esc(t)}</p>`).join("")}
        ${linkList([...(V.notices ?? []).map((id) => noticeBy.get(id)).filter(Boolean), ...(V.links ?? [])])}
        ${liveGoods.length ? `<ul class="items">${[...liveGoods].sort(byTags({ here: ["live"] })).map((g) => goodsRow(g, { here: ["live"] })).join("")}</ul>` : `<p class="none">${esc(TEXT.liveNone)}</p>`}`,
    });
  }

  // 会場の外のポップアップ：店舗と日程・特典などの文（データの popup）と、そこだけの品。event があれば、その予定のリンクを先に出す
  function popupCard() {
    const V = G.popup;
    if (!V) return "";
    return foldCard({
      theme: "rose",
      id: "booth-popup",
      no: "popup",
      open: !!V.open,
      n: popupGoods.length,
      title: V.title,
      body: `${(V.lines ?? []).map((t) => `<p class="note">${esc(t)}</p>`).join("")}
        ${linkList([...(C.eventOf(V)?.links ?? []), ...(V.links ?? [])])}
        <ul class="items">${[...popupGoods].sort(byTags()).map((g) => goodsRow(g)).join("")}</ul>`,
    });
  }

  // コラボメニュー（飲食）：施設・企画ごとのカード（データの food.groups）。中は店舗名（maker）ごとにまとめる
  function foodCards() {
    const groups = G.food?.groups ?? [];
    if (!groups.length && !foodGoods.length) return "";
    return groups
      .map((fg) => {
        const gs = foodGoods.filter((g) => g.foodGroup === fg.id);
        if (!gs.length && !fg.lines?.length) return "";
        const body = `${(fg.lines ?? []).map((t) => `<p class="note">${esc(t)}</p>`).join("")}
          ${linkList([...(fg.notices ?? []).map((id) => noticeBy.get(id)).filter(Boolean), ...(fg.links ?? [])])}
          ${[...C.groupBy(gs, (g) => g.maker)].map(([m, list]) => `<h4 class="official__maker">${esc(m)}</h4><ul class="items">${list.map((g) => goodsRow(g)).join("")}</ul>`).join("")}`;
        return foldCard({
          theme: fg.theme ?? "teal",
          id: `booth-food-${fg.id}`,
          no: `food-${fg.id}`,
          open: !!fg.open,
          n: gs.length,
          title: fg.title,
          body,
        });
      })
      .join("");
  }

  // 会場の売り場・設備（ブースの無いもの：主催展示・ワークショップ・クロークなど）の説明。マップで押すと、ここへ移る。
  // event があれば、日時・場所の行とリンクを予定から足す（catalog.js の spotOf）
  const infoSpots = Object.entries(M.spots).filter(([, s]) => !s.booths && !s.official).map(([id, s]) => [id, C.spotOf(s)]);
  const spotsHtml = () =>
    infoSpots
      .map(([id, s]) =>
        foldCard({
          theme: "violet",
          id: `spot-${id}`,
          no: id,
          cls: " spot",
          title: s.title,
          body: `${s.lines?.length ? `<ul class="items">${s.lines.map((t) => textRow(t)).join("")}</ul>` : ""}${linkList(s.links)}`,
        })
      )
      .join("");

  // しぼり込み・検索中は、見えているカードを開く。外したら、そうして開いたカードだけ閉じる（自分で開いた・選んで開いたものは残す）
  function fold($el, on, active) {
    if (on && active && !$el.open) {
      $el.open = true;
      $el.dataset.auto = "";
    } else if (!active && "auto" in $el.dataset) {
      $el.open = false;
      delete $el.dataset.auto;
    }
  }
  // 選んで開く（しぼり込みを外しても閉じない）
  const openCard = ($el) => {
    $el.open = true;
    delete $el.dataset.auto;
  };

  // ---------- 売り場のしぼり込みのボタンと節 ----------
  const THEME = { official: "gold", booth: "pink", live: "violet", popup: "rose", food: "teal", loose: "indigo", spot: "violet" };
  // ボタンの名前。幅が足りないときは <wbr> の位置で2行に折り返す（goods.css の .at__label）
  const BUTTON = { all: TEXT.all, official: "公式<wbr>物販", booth: "企業<wbr>ブース", live: "ライブ<wbr>物販", popup: "HMV<wbr>ポップ", food: "コラボ<wbr>メニュー" };
  function guideHtml() {
    const btn = (at, n) =>
      `<button type="button" class="at${at === "all" ? "" : ` theme-${THEME[at]}`}" data-at="${at}" aria-pressed="false">` +
      `<span class="at__label">${BUTTON[at]}</span><span class="at__n"><b>${n}</b>点</span></button>`;
    return `<div class="ats">${btn("all", TOTAL)}${["official", "booth", "live", "popup", "food"]
      .map((at) => btn(at, COUNT[at]))
      .join("")}</div>`;
  }
  const section = (at, body) =>
    body
      ? `<section class="sec theme-${THEME[at]}" data-sec="${at}">
          <h2 class="sec-title">${esc(C.TEXT.at[at])}${at in COUNT ? `<span class="sec-title__count">${C.TEXT.count(COUNT[at])}</span>` : ""}</h2>
          ${TEXT.leads[at] ? `<p class="lead">${esc(TEXT.leads[at])}</p>` : ""}
          ${body}
        </section>`
      : "";

  // ---------- しぼり込み ----------
  // 売り場は節ごとに、検索は品の行ごとに隠す。検索中は、中に見える行が無いカード・節を隠す。会場の案内は「すべて」のときだけ。
  // しぼり込み・検索中は見えているカードを開き、外したらそうして開いたものだけ閉じる（fold）。
  // 見えているカードは、マップのページにも送り、当たったところとして濃く出す（../map/map.js の setHits）
  const state = { at: "all", q: "" };
  const $list = $("list");
  const $query = $("query");
  function applyFilter() {
    const q = norm(state.q.trim());
    const active = state.at !== "all" || !!q;
    $list.querySelectorAll(".item").forEach((li) => (li.hidden = !!q && !li.dataset.text.includes(q)));
    $list.querySelectorAll(".block").forEach((el) => (el.hidden = !el.querySelector(".item:not([hidden])")));
    const hits = new Set();
    $list.querySelectorAll(".sec").forEach((sec) => {
      const at = sec.dataset.sec;
      const atOn = at === "spot" ? state.at === "all" : state.at === "all" || state.at === at;
      let secAny = false;
      sec.querySelectorAll(".card").forEach((card) => {
        const on = atOn && (!q || !!card.querySelector(".item:not([hidden])"));
        card.hidden = !on;
        fold(card, on, active);
        secAny ||= on;
        if (on && card.dataset.no) hits.add(card.dataset.no);
      });
      sec.hidden = !secAny;
    });
    $("empty").hidden = !!$list.querySelector(".sec:not([hidden])");
    $("guide")
      .querySelectorAll("button[data-at]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.at === state.at)));
    if (embedded) tell({ type: "hits", hits: [...hits], active });
  }
  function resetFilter() {
    state.at = "all";
    state.q = "";
    $query.value = "";
    applyFilter();
  }

  // ---------- 開始（一覧） ----------
  $("guide").innerHTML = guideHtml();
  $query.placeholder = TEXT.search;
  $query.setAttribute("aria-label", TEXT.search);
  $("lead").textContent = G.priceNote ?? "";
  $list.innerHTML =
    section("official", officialCard()) +
    section("booth", booths.length ? `<div class="booth-list">${booths.map(boothCard).join("")}</div>` : "") +
    section("live", liveCard()) +
    section("popup", popupCard()) +
    section("food", foodCards()) +
    section("loose", looseCard()) +
    section("spot", spotsHtml());
  window.TT_WISH(Y, C); // ほしいものリスト（wishlist.js。品の行の♡と、浮かぶボタン・左の列）
  $("empty").textContent = TEXT.empty;
  const [y, mo, d] = dateOf(Y.updated);
  const sources = [...G.sources, ...C.notices.filter((n) => n.kind === "maker"), ...C.officialMaps];
  $("footer").innerHTML = `
    ${G.notice ? `<p>${esc(G.notice)}</p>` : ""}
    <p class="site-footer__updated">${esc(TEXT.updated(`${y}年${mo}月${d}日`))}</p>
    <p>${br(TEXT.disclaimer)}</p>
    <p class="sources">${esc(TEXT.sources)}：${sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("　")}</p>
    <p class="sources"><a href="gacha/${TT_UTIL.file ? "index.html" : ""}" id="gachaLink">${esc(TEXT.gacha)}</a></p>`;
  // グッズガチャ：アプリの枠の中では、枠（nav.js）がアプリの前面に重ねて開く。単独の表示・新しいタブ（修飾キー）ではリンクのまま開く
  $("gachaLink").addEventListener("click", (e) => {
    if (!embedded || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    parent.postMessage({ sm27: "gacha", type: "open" }, TT_UTIL.msgOrigin);
  });

  // ---------- ほしいものリスト（2カラムの左の列。いつも開いている） ----------
  // 名前と件数・合計（wishlist.js が入れる）を見出しに出す。スマホは浮かぶボタンから dialog で開く
  $("drawerLabel").textContent = TEXT.drawer;
  const $wishPanel = $("wish");

  // ---------- 選択（一覧のカード） ----------
  // ブース・売り場・設備の名前から、一覧のカードを探す（中にブースがある売り場は、その先頭のブース）
  const cardOf = (id) => $(`booth-${M.spots[id]?.booths?.[0] ?? id}`) ?? $(`spot-${id}`);
  // 選んだカードを強調する（#booth-○○ も合わせる）
  function pickCard($card, id) {
    $list.querySelectorAll(".card.is-picked").forEach((el) => el.classList.remove("is-picked"));
    $card.classList.add("is-picked");
    if (cardOf(id)) history.replaceState(null, "", `#booth-${id}`);
  }
  // 一覧のカードへ移って光らせる。しぼり込みで隠れているときは、しぼり込みを解く
  function showCard(id, { instant = false } = {}) {
    const $card = cardOf(id);
    if (!$card) return;
    if ($card.hidden) resetFilter();
    openCard($card); // 選んで開いたので、しぼり込みを外しても閉じない
    pickCard($card, id);
    $card.scrollIntoView({ behavior: instant ? "auto" : behavior, block: "start" });
    $card.classList.remove("is-flash");
    void $card.offsetWidth;
    $card.classList.add("is-flash");
  }

  applyFilter();

  // ---------- 操作 ----------
  // 売り場のボタン：その売り場にしぼる。一覧はすぐ下なので、スクロールはしない
  $("guide").addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-at]");
    if (!b) return;
    state.at = state.at === b.dataset.at ? "all" : b.dataset.at; // 選んでいる売り場をもう一度押すと外す
    applyFilter();
  });
  $query.addEventListener("input", () => {
    state.q = $query.value;
    applyFilter();
  });
  // カードの番号を押すと、マップのページに切り替えてそのブースを示す。
  // カードを開いたときは、マップでそのブース・売り場を選んでおく（切り替えはしない。マップに無いものは、マップのページが無視する）
  $list.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-map]");
    if (el) return toMap(el.dataset.map);
    const $card = ev.target.closest(".card__head, .official__head")?.parentElement;
    if ($card && !$card.open && $card.dataset.no && embedded) tell({ type: "select", id: $card.dataset.no });
  });
  if (embedded) listen({ card: (m) => showCard(m.id) });

  // 2カラムの持ち手：カレンダー（app.js）と同じ操作・同じ処理（util.js の splitter）。ドラッグ（ダブルクリックで既定、← → キーでも動く）で左の列の幅（割合）を変え、この端末に覚える。
  // ドラッグ中は一覧のカードの中身を組み直さない（goods.css の .is-frozen）
  {
    const $main = $("main");
    // 2カラムのタッチ：一覧とほしいものリストを、別々の指で独立してスクロールできるようにする（util.js の touchPan）
    TT_UTIL.touchPan($main, { enabled: () => twoCol.matches });
    TT_UTIL.touchPan($wishPanel, { scroller: () => $wishPanel.querySelector(".wishlist__body"), enabled: () => twoCol.matches });
    // 左の列（ほしいものリスト）が読める幅の下限は300px、一覧は320px
    TT_UTIL.splitter({
      $split: $("split"),
      $main: $("cols"),
      cssVar: "--side-w",
      key: "sm27-goods-wish-w",
      def: 40,
      minA: 300,
      minB: 320,
      $frozen: $main,
      cards: ".card",
    });
    // 高さは dvh ではなく innerHeight で決める（goods.css の --app-h。カレンダーと同じ。Android の Chrome は、読み込み直したあと dvh が古い高さのまま残ることがある）
    const resize = () => document.documentElement.style.setProperty("--app-h", `${innerHeight}px`);
    window.addEventListener("resize", resize);
    resize();
  }

  // #booth-○○ なら、そのブースの一覧のカードへ（共有したリンクから開いたとき・開いたままハッシュが変わったとき）
  function openHash({ instant = false } = {}) {
    let id = "";
    try {
      id = decodeURIComponent(location.hash.match(/^#booth-(.+)$/)?.[1] ?? "");
    } catch {
      return; // 壊れたハッシュは無視する
    }
    if (!id || !cardOf(id)) return;
    showCard(id, { instant });
  }
  window.addEventListener("hashchange", () => openHash());
  openHash({ instant: true });
  if (embedded) tell({ type: "ready" });
})();
