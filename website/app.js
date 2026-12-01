(() => {
  const { site, range, updatedAt } = window.TT_DATA;
  const { esc, nl, toMin, nowJST, weekday } = window.TT_UTIL;
  // sessions を持つ予定は、共通項目に公演ごとの項目を重ねて、公演ごとの予定に展開する
  const events = window.TT_DATA.events.flatMap(({ sessions, ...common }) => (sessions ? sessions.map((s) => ({ ...common, ...s })) : [common]));
  // データ中の文字列に "\n" を入れると改行（<br>）になる。本文は br（エスケープ＋改行）、属性は esc を使う
  const nlAll = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, nl(v)]));
  const B = nlAll(site.badges);
  const L = nlAll(site.labels);
  const TR = nlAll(site.train);
  // 日付は data.js に id（"YYYY-MM-DD"）だけを書き、表示する日付・曜日はここで作る
  const WEEK_EN = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const WEEK_JA = ["日", "月", "火", "水", "木", "金", "土"];
  // 曜日の色分け（style.css の [data-wd]）：平日は weekday、土曜は sat、日曜は sun
  const WD = ["sun", "weekday", "weekday", "weekday", "weekday", "weekday", "sat"];
  const dayOf = (id) => {
    const w = weekday(id);
    return { id, label: `${Number(id.slice(5, 7))}/${Number(id.slice(8))}`, week: WEEK_EN[w], weekJa: WEEK_JA[w], wd: WD[w] };
  };
  const days = window.TT_DATA.days.map(dayOf);
  const dayIndex = (id) => days.findIndex((d) => d.id === id);
  // 会場は各イベントの会場フィールドから重複を除いて集め、letter 順に並べる
  const venues = [...new Map(events.map((e) => [e.letter, e])).values()].sort((x, y) => x.letter.localeCompare(y.letter));

  // カレンダーの列の並びと表示・非表示（並べ替えボタンで変える。この端末に覚える）。下の会場カードは変えない
  const PREF_KEY = "sm27-venue-pref";
  const loadPref = () => {
    try {
      const p = JSON.parse(localStorage.getItem(PREF_KEY));
      return { order: Array.isArray(p?.order) ? p.order : [], hidden: Array.isArray(p?.hidden) ? p.hidden : [] };
    } catch {
      return { order: [], hidden: [] };
    }
  };
  const pref = loadPref();
  const savePref = () => {
    try {
      if (!pref.order.length && !pref.hidden.length) localStorage.removeItem(PREF_KEY);
      else localStorage.setItem(PREF_KEY, JSON.stringify(pref));
    } catch {}
  };
  // 覚えた並び（なくなった会場は捨て、新しい会場は末尾に足す）
  const orderedVenues = () => {
    const by = new Map(venues.map((v) => [v.letter, v]));
    const first = pref.order.filter((l) => by.has(l));
    return [...new Set([...first, ...venues.map((v) => v.letter)])].map((l) => by.get(l));
  };
  const boardVenues = () => orderedVenues().filter((v) => !pref.hidden.includes(v.letter));

  const $dayNav = document.getElementById("dayNav");
  const $scroll = document.getElementById("ttScroll");
  const $tt = document.getElementById("tt");
  const $venueList = document.getElementById("venueList");
  const $toBoard = document.getElementById("toBoard");
  // 2カラム（641px〜）か。幅の測定は2カラムのときだけ行う（1カラムでは要らないのに、読み込み中のレイアウトを強制するため）
  const twoCol = window.matchMedia("(min-width: 641px)");
  // 2カラムのタッチ：時間割（左）と会場一覧（右。2カラムでは自分の枠の中でスクロールする。style.css）を、別々の指で独立して動かせるようにする（util.js の touchPan）
  TT_UTIL.touchPan($scroll, { axis: "xy", enabled: () => twoCol.matches });
  TT_UTIL.touchPan(document.querySelector(".main__inner"), { enabled: () => twoCol.matches });
  // この表の上で始まった指だけ（ev.touches は画面全体の指。右の列の指を数えると、別の列の指でピンチになってしまう）
  const mine = (ev) => [...ev.touches].filter((t) => $scroll.contains(t.target));
  // 画面の大きさが変わったときに持ち手の幅と時間割の高さを合わせる処理（下の持ち手の中で入れる。resize のまとめ処理が呼ぶ）
  let syncSplit = null;

  // 2カラム表示の持ち手：ドラッグ（ダブルクリックで半々、← → キーでも動く）で時間割の幅を変え、この端末に覚える（処理は util.js の splitter。グッズマップ・グッズ一覧と共通）。
  // 幅の下限は px で決める（2カラムは幅641px〜。横向きのスマホやiPad miniでも、時間割・会場一覧とも読める幅を残す）
  const $split = document.getElementById("split");
  if ($split) {
    const $main = $split.parentElement;
    // ドラッグ中は会場カードの枠だけを幅に合わせ、中身は押した時の幅のまま組み直さない（時間割だけを毎フレーム組み直す。style.css の .is-frozen）。
    // 動かす手を止めたら、その幅で中身も組み直す
    const $side = $main.querySelector(".main__inner");
    const freeze = () => {
      if ($side.classList.contains("is-frozen")) return;
      $side.querySelectorAll(".venue-card").forEach((card) => {
        const cs = getComputedStyle(card);
        card.style.setProperty("--cw", `${card.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)}px`);
      });
      $side.classList.add("is-frozen");
    };
    const thaw = () => $side.classList.remove("is-frozen");
    const sp = TT_UTIL.splitter({
      $split,
      $main,
      cssVar: "--board-w",
      key: "sm27-board-w",
      def: 50,
      minA: 300,
      minB: 260,
      hold: true, // 持ち手を選ぶ・外すと持ち手の列が広がる・戻る（style.css の --split-extra）ので、そのあいだも会場カードの中身を止める
      freeze,
      thaw,
      onSave: () => $split.dispatchEvent(new Event("resized")), // 幅が決まったら、予定カードの収まりを測り直す（ドラッグ中は重いので測らない。下の fitEvents）
    });
    // 時間割と持ち手の高さは dvh ではなく innerHeight で決める（style.css の --app-h）。
    // Android の Chrome は、更新ボタンで読み込み直したあと dvh が古い高さのまま残り、resize の後も直らないことがある（日付ボタンが画面の下にはみ出した）
    let appH = 0;
    const setAppH = () => {
      if (appH === innerHeight) return;
      appH = innerHeight;
      for (const el of [$main.querySelector(".board"), $split, $side]) el.style.setProperty("--app-h", `${appH}px`);
    };
    setAppH();
    // 画面の幅が変わったら（端末を回したときなど）、下限をかけ直す
    let appW = innerWidth;
    syncSplit = () => {
      if (appW !== innerWidth) {
        appW = innerWidth;
        sp.setW(sp.cur(), false);
      }
      setAppH();
    };
  }

  const toHour = (hhmm) => toMin(hhmm) / 60;
  const pos = (hour) => `calc(${hour - range.start} * var(--hour))`;
  const span = (from, to) => `calc(${to - from} * var(--hour))`;
  // エスケープ後に、許可タグ（<strong> と <br>）だけ復活させる
  const br = (s) =>
    nl(esc(s)).replace(/&lt;(\/?strong|br\s*\/?|wbr\s*\/?)&gt;/gi, "<$1>");

  const badge = (cls, text) => `<span class="badge badge--${cls}">${text}</span>`;
  const badges = (ev) =>
    (ev.official ? "" : badge("fan", B.fan)) +
    (ev.tentative === true ? badge("tentative", B.tentative) : "");

  // 会場見出し名（表の列見出しと下のカードで共通）。括弧書きは小さく表示
  // 見出しの会場名の幅の目安（全角=1、半角=0.6）。狭い見出しで改行せず収まる文字サイズを CSS で出すのに使う
  const nameWidth = (v) => [...(v.short ?? v.name)].reduce((w, c) => w + (c.charCodeAt(0) < 256 ? 0.6 : 1), 0).toFixed(1);
  const headName = (v) => br(v.short ?? v.name).replace(/（(.+?)）/, "<small>（$1）</small>");

  // 仮の時刻は取り消し線で示す（tentative: true＝すべて仮、"end"＝終演のみ仮）
  // 表示する時刻は先頭の0を省く（07:00 → 7:00）。データは "HH:MM" のまま
  const hm = (t) => t.replace(/^0/, "");
  const tbd = (t) => `<s class="tbd">${hm(t)}</s>`;
  const fmtTime = (e, which) => (e.tentative === true || (e.tentative === "end" && which === "end") ? tbd(e[which]) : hm(e[which]));

  const timeText = (ev) => (ev.allDay ? L.allDayUnannounced : `${hm(ev.start)} – ${hm(ev.end)}`);

  // 行構成: 1行目=会場見出し、以降は日ごとに [日付帯, カレンダー本体]
  // 行の並び：1日目の日付帯 → 会場見出し（2行目・style.css） → 1日目の本体 → 2日目の日付帯 → 2日目の本体 …（日付帯が会場見出しの上に来る）
  // 1日目は「日付帯・会場見出し・本体」、2日目以降は「日付帯・本体」（会場見出しは一番上の1つだけ）
  const dayRow = (i) => (i === 0 ? 1 : 2 + i * 2);
  const bodyRow = (i) => 3 + i * 2;

  // index.html の枠に、固定の文言を流し込む
  function renderStatic() {
    const set = (id, html) => (document.getElementById(id).innerHTML = html);
    set("siteTitle", `<span class="day-nav__brand">${br(site.name)}</span> <span class="day-nav__sub">${br(site.subtitle)}</span>`);
    if (site.train.showChip === false) document.getElementById("trainChip").remove();
    else set("trainChip", `<span class="day-chip__label">${TR.chip}</span><span class="day-chip__week">${TR.chipEn}</span>`);
    set("boardHint", br(site.boardHint));
    set("venuesTitle", br(site.venuesTitle));
    set("disclaimer", br(site.disclaimer));
    const $repo = document.getElementById("repoLink");
    $repo.href = site.repo.url;
    $repo.innerHTML = `${br(site.repo.label)} ↗`;
    set("toBoard", br(site.toBoard));
    const mark = {
      open: '<span class="legend__open"></span>',
      wait: '<span class="legend__wait"></span>',
    };
    set(
      "legend",
      site.legend
        .map(({ mark: m, text }) => `<li>${mark[m] ?? badge(m, B[m])}${br(text)}</li>`)
        .join("")
    );
  }

  function renderNav() {
    $dayNav.innerHTML = days
      .map(
        (d) => `<button class="day-chip" data-day="${d.id}">
          <span class="day-chip__date notranslate" translate="no">${Number(d.id.slice(8))}</span><span class="day-chip__week" data-wd="${d.wd}">${d.week}</span>
        </button>`
      )
      .join("");
  }

  function renderBoard() {
    const shown = sorting ? orderedVenues() : boardVenues();
    const off = (v) => sorting && pref.hidden.includes(v.letter);
    const visCount = shown.filter((v) => !off(v)).length;
    // 並べ替え中、見出しの真下にくっつけて出す表示・非表示のボタン（列ごとに1つ。見出しと一緒に貼り付く）
    const visBtn = (v) => `<button type="button" class="tt-vis" data-vis="${v.letter}" aria-pressed="${!off(v)}" ${!off(v) && visCount <= 1 ? "disabled" : ""}><span>${off(v) ? "表示<wbr>する" : "非表示<wbr>にする"}</span></button>
      <span class="tt-move"><button type="button" data-move="${v.letter}:-1" aria-label="${esc(v.short ?? v.name)}を左へ" ${shown[0] === v ? "disabled" : ""}>← 左</button><button type="button" data-move="${v.letter}:1" aria-label="${esc(v.short ?? v.name)}を右へ" ${shown.at(-1) === v ? "disabled" : ""}>右 →</button></span>`;
    $tt.classList.toggle("is-sorting", sorting);
    const hours = [];
    for (let h = range.start; h <= range.end; h++) hours.push(h);

    const axis = (row, extra = "") => `<div class="tt-axis${extra}" style="grid-row:${row}">${hours
      .map(
        (h) => `<div class="tt-axis__hour" style="top:${pos(h)}">
          <span class="tt-axis__h notranslate" translate="no">${h}</span>
        </div>`
      )
      .join("")}</div>`;

    const heads = `<div class="tt-corner"></div>${shown
      .map(
        (v) => `<div class="tt-head-cell${off(v) ? " is-off" : ""}" data-l="${v.letter}"><div class="tt-head theme-${v.theme}">
          <span class="tt-head__letter">${v.letter}</span>
          <span class="tt-head__name" style="--nl:${nameWidth(v)}" title="${esc(v.name)}">${headName(v)}</span>
          <span class="tt-head__kind tt-head__kind--${v.fan ? "fan" : "official"}">${v.fan ? B.fan : B.official}</span>
        </div>${sorting ? visBtn(v) : ""}</div>`
      )
      .join("")}`;

    const sections = days
      .map((d, i) => {
        const dayEvents = events.filter((e) => e.days.includes(d.id));
        // 1日目の左端から予定のない列が2つ以上続くとき、その列をまたいで「下へスクロール」の案内を置く
        const empty = shown.findIndex((v) => dayEvents.some((e) => e.letter === v.letter));
        const hintSpan = i === 0 && site.scrollHint && !sorting ? (empty < 0 ? shown.length : empty) : 0;
        const hint =
          hintSpan >= 2
            ? `<div class="tt-hint" style="--span:${hintSpan}"><button type="button" class="tt-hint__card" data-goto-day="2027-02-06">${br(site.scrollHint)}<span class="tt-hint__arrow" aria-hidden="true">↓</span></button></div>`
            : "";
        const cols = shown
          .map((v, vi) => {
            const blocks = dayEvents
              .filter((e) => e.letter === v.letter)
              .map((e) => renderEvent(e))
              .join("");
            return `<div class="tt-col theme-${v.theme}${v.fan ? " tt-fan" : ""}${i > 0 ? " tt-col--round" : ""}${off(v) ? " is-off" : ""}" data-l="${v.letter}" style="grid-row:${bodyRow(i)}">${vi === 0 ? hint : ""}${blocks}</div>`;
          })
          .join("");
        // 日付帯は日ごとに上へ貼り付く。次の日の帯が下から来て、前の日の帯を押し上げて入れ替わる（updateActiveChip）
        const band = `<div class="tt-day${i === 0 ? " tt-day--top" : ""}" style="grid-row:${dayRow(i)}">${dayBand(d)}</div>`;
        return `${band}${axis(bodyRow(i))}${cols}`;
      })
      .join("");

    // 最終日の次の日（2/8）は、最終日の日付帯を上端まで届かせるための埋め草。画面に収まる分だけ見せる（fitTail）
    const n = days.length;
    const ghostDay = dayOf(new Date(Date.parse(days[n - 1].id) + 864e5).toISOString().slice(0, 10));
    const ghostCols = shown
      .map((v) => `<div class="tt-col tt-ghost theme-${v.theme}${v.fan ? " tt-fan" : ""} tt-col--round${off(v) ? " is-off" : ""}" data-l="${v.letter}" style="grid-row:${bodyRow(n)}"></div>`)
      .join("");
    const ghost = `<div class="tt-day tt-ghost" style="grid-row:${dayRow(n)}">${dayBand(ghostDay)}</div>${axis(bodyRow(n), " tt-ghost")}${ghostCols}`;

    $tt.style.setProperty("--cols", shown.length);
    const body = `calc(${range.end - range.start} * var(--hour))`;
    $tt.style.gridTemplateRows = `var(--divider) var(--head) ${body} repeat(${n - 1}, var(--divider) ${body}) var(--ghost-band, 0px) var(--ghost, 0px)`;
    $tt.innerHTML = `${heads}${sections}${ghost}<div class="tt-day-tools"><div class="tt-tools">${sortBtnHtml()}${refreshBtn}</div></div><div class="tt-now" hidden></div>`;

    renderVenues();
    updateNow();
  }

  const dayBand = (d) => `<span class="tt-day__label">
      <span class="tt-day__date notranslate" translate="no">${d.label}</span>
      <span class="tt-day__week" data-wd="${d.wd}">${d.week}</span>
      <span class="tt-day__ja" data-wd="${d.wd}">（${d.weekJa}）</span>
    </span>`;

  // 右端の更新ボタン：ページと画像のキャッシュを消して読み込み直す
  const refreshBtn = `<button type="button" class="tt-refresh" data-refresh aria-label="キャッシュを消して更新">更新</button>`;
  // 更新ボタンの左隣：並べ替えモードの入り切り（モードの中は下の sorting 以降）
  const sortBtnHtml = () => `<button type="button" class="tt-refresh tt-sort${sorting ? " is-on" : ""}" data-sort aria-pressed="${sorting}" aria-label="${sorting ? "並べ替えを終える" : "会場の表示と順序を変える"}">${sorting ? "完了" : "並べ替え"}</button>`;

  // 並べ替えモード：見出しの下のボタンで、列を左右へ動かす・表示と非表示を切り替える（ドラッグは、ピンチや横スクロールと混ざるので使わない）。非表示の列も薄く出す。
  // 変えたらすぐ覚える（pref）。更新ボタンは使えるまま
  let sorting = false;
  const rerender = () => {
    renderBoard();
    invalidate();
    updateDensity();
    // 描き直した日付ラベルには位置の指定（translateY）が残っていないので、覚えている値を捨てて塗り直す
    painted.length = 0;
    updateActiveChip();
  };
  function toggleSort() {
    sorting = !sorting;
    rerender();
  }
  function toggleVenue(l) {
    const all = orderedVenues().map((v) => v.letter);
    const on = !pref.hidden.includes(l);
    if (on && all.filter((x) => !pref.hidden.includes(x)).length <= 1) return; // 最後の1つは隠せない
    pref.order = all;
    pref.hidden = on ? [...pref.hidden, l] : pref.hidden.filter((x) => x !== l);
    savePref();
    rerender();
  }
  // 列を1つ左右へ動かす（並べ替え中は非表示の列も並んでいるので、全列の並びで入れ替える）
  function moveVenue(l, dir) {
    const order = orderedVenues().map((v) => v.letter);
    const i = order.indexOf(l);
    const k = i + dir;
    if (i < 0 || k < 0 || k >= order.length) return;
    [order[i], order[k]] = [order[k], order[i]];
    pref.order = order;
    savePref();
    // 動く前の横位置を覚え、描き直したあとに元の位置から素早く滑らせる
    const left = (l) => $tt.querySelector(`.tt-head-cell[data-l="${l}"]`)?.getBoundingClientRect().left;
    const before = Object.fromEntries(order.map((x) => [x, left(x)]));
    rerender();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      order.forEach((x) => {
        const dx = before[x] - left(x);
        if (dx) $tt.querySelectorAll(`[data-l="${x}"]`).forEach((el) => el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 160, easing: "ease-out" }));
      });
    $tt.querySelector(`[data-move="${l}:${dir}"]`)?.focus({ preventScroll: true });
  }

  let toastTimer;
  function toast(msg, ms = 6000, sub = "") {
    let $t = document.querySelector(".toast");
    if (!$t) {
      $t = document.createElement("div");
      $t.className = "toast";
      $t.setAttribute("role", "status");
      document.body.append($t);
    }
    $t.textContent = msg;
    if (sub) {
      const $s = document.createElement("div");
      $s.className = "toast__sub";
      // sub は [左, 右] で渡す。右（分数）は右端に固定する
      const [l, r] = Array.isArray(sub) ? sub : [sub, ""];
      const $l = document.createElement("span");
      $l.textContent = l;
      const $r = document.createElement("span");
      $r.textContent = r;
      $s.append($l, $r);
      $t.append($s);
    }
    $t.hidden = false;
    // 更新ボタンの真下に、ボタンを指す吹き出しとして出す
    const r = document.querySelector("[data-refresh]")?.getBoundingClientRect();
    if (r) {
      $t.style.top = `${r.bottom + 12}px`;
      $t.style.right = `${Math.max(8, innerWidth - r.right)}px`;
      $t.style.setProperty("--tail", `${Math.max(12, r.width / 2 - 6)}px`);
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($t.hidden = true), ms);
  }

  let refreshing = false;
  async function hardRefresh() {
    if (refreshing) return;
    if (!navigator.onLine) return toast("オフラインのため更新できませんでした");
    refreshing = true;
    document.body.classList.add("is-refreshing");
    const msg = "更新中です。オフラインや回線が遅いと表示に時間がかかるかもしれません";
    toast(msg, 30000);
    try {
      // 先に最新を取得できるか確かめる（失敗したら今のキャッシュは消さない＝オフラインで真っ白にならない）
      // まず最新の precache.js を取得して評価し、コード側・画像側の最新一覧を得る（1回の押下で新しい画像リストも反映する）
      const precacheUrl = new URL("precache.js", location.href).href;
      const pcRes = await fetch(precacheUrl, { cache: "no-cache" });
      if (!pcRes.ok) throw new Error("fetch failed");
      const precacheText = await pcRes.text();
      const fresh = {};
      new Function("self", precacheText)(fresh);
      const imgs = fresh.PRECACHE_IMAGES || self.PRECACHE_IMAGES || {};
      const precacheList = fresh.PRECACHE || self.PRECACHE || [];

      // 画像（PRECACHE_IMAGES）は別のキャッシュ（sm27-img）で版ごとに持つので、版が変わったもの・新しいものだけ取得する
      const imgPaths = new Set(Object.keys(imgs).map((p) => new URL(p, location.href).pathname));
      // github.io（SM27_SITE が "pages"）は PWA を外しているので、画像のキャッシュも作らない（最新の取得だけ行う）
      const pages = self.SM27_SITE === "pages";
      const imgCache = "caches" in window && !pages ? await caches.open("sm27-img") : null;
      const staleImgs = [];
      for (const p of Object.keys(imgs)) {
        const key = new URL(`${p}?v=${imgs[p]}`, location.href).href;
        if (!(await imgCache?.match(key))) staleImgs.push({ path: p, key });
      }
      const precachePath = new URL(precacheUrl).pathname;
      const codeUrls = [
        location.href,
        ...precacheList.map((u) => new URL(u, location.href).href),
        ...performance.getEntriesByType("resource").map((r) => r.name),
      ]
        .filter((u) => {
          const x = new URL(u);
          return x.origin === location.origin && !imgPaths.has(x.pathname) && x.pathname !== precachePath;
        })
        // フォルダのページ（カレンダー・goods/・map/）は ?embed=1 などの引数が付いても中身は同じ（sw.js も引数を無視して保存する）。
        // 引数を外して、条件付き取得（304）のできる URL に寄せる
        .map((u) => {
          const x = new URL(u);
          if (x.pathname.endsWith("/")) x.search = "";
          return x.href;
        });
      const codeList = [...new Set(codeUrls)];
      const total = 1 + codeList.length + staleImgs.length;
      let done = 1;
      toast(msg, 30000, ["precache.jsを更新中…", `${done}/${total}`]);
      const codeRes = await Promise.all(
        codeList.map(async (u) => {
          const r = await fetch(u, { cache: "no-cache" });
          const name = decodeURIComponent(new URL(u).pathname.split("/").filter(Boolean).pop() || "index.html");
          toast(msg, 30000, [`${name}を更新中…`, `${++done}/${total}`]);
          return r;
        }),
      );
      if (codeRes.some((r) => !r.ok)) throw new Error("fetch failed");

      // 更新対象の画像は、旧 sw.js（v52）が古い版をキャッシュから返さないよう既存エントリを待避・一時削除してから取得し、失敗時は復元する
      if (staleImgs.length) {
        const backups = new Map();
        const stalePaths = new Set(staleImgs.map((it) => new URL(it.path, location.href).pathname));
        if (imgCache) {
          const existing = await imgCache.keys();
          await Promise.all(
            existing
              .filter((r) => stalePaths.has(new URL(r.url).pathname))
              .map(async (r) => {
                const cached = await imgCache.match(r);
                if (cached) backups.set(r.url, cached);
                await imgCache.delete(r);
              }),
          );
        }
        try {
          const settled = await Promise.allSettled(
            staleImgs.map(async (item) => {
              const r = await fetch(item.path, { cache: "reload" });
              if (!r.ok) throw new Error("fetch failed");
              const name = decodeURIComponent(new URL(item.path, location.href).pathname.split("/").filter(Boolean).pop() || "image");
              toast(msg, 30000, [`${name}を更新中…`, `${++done}/${total}`]);
              return { item, r };
            }),
          );
          const failed = settled.find((s) => s.status === "rejected");
          if (failed) throw failed.reason;
          if (imgCache) {
            await Promise.all(settled.map(({ value: { item, r } }) => imgCache.put(item.key, r.clone())));
          }
        } catch (err) {
          if (imgCache) {
            const keys = await imgCache.keys();
            await Promise.all(keys.filter((r) => stalePaths.has(new URL(r.url).pathname)).map((r) => imgCache.delete(r)));
            await Promise.all([...backups].map(([url, res]) => imgCache.put(url, res)));
          }
          throw err;
        }
      }

      if (imgCache) {
        const keep = new Set(Object.keys(imgs).map((p) => new URL(`${p}?v=${imgs[p]}`, location.href).href));
        await Promise.all((await imgCache.keys()).filter((r) => !keep.has(r.url)).map((r) => imgCache.delete(r)));
      }

      if (pages) {
        // github.io：残っている sm27- のキャッシュとこのページの登録をすべて消す。同じ realryo1.github.io の運行情報などには触れない
        if ("caches" in window) await Promise.all((await caches.keys()).filter((k) => k.startsWith("sm27-")).map((k) => caches.delete(k)));
        if ("serviceWorker" in navigator) await (await navigator.serviceWorker.getRegistration())?.unregister();
      } else {
        // 地図のスタイル・タイルの一覧（sw.js の MAP_CACHE のうち /styles/ と /planet）は、ふだんは保存済みを使うので、ここで取り直す。
        // 取れなくてもサイトの更新は止めない（保存済みのまま）
        if ("caches" in window) {
          const mapCache = await caches.open("sm27-map");
          const idx = (await mapCache.keys()).filter((r) => /^\/(styles\/|planet$)/.test(new URL(r.url).pathname));
          await Promise.all(idx.map((r) => fetch(r.url, { cache: "no-cache" }).then((res) => res.ok && mapCache.put(r.url, res)).catch(() => {})));
        }
        // フォント・ライブラリ・画像のキャッシュ（sw.js の FONT_CACHE・LIB_CACHE・IMG_CACHE）は残す
        if ("caches" in window) await Promise.all((await caches.keys()).filter((k) => k !== "sm27-fonts" && k !== "sm27-lib" && k !== "sm27-img" && k !== "sm27-map").map((k) => caches.delete(k)));
        if ("serviceWorker" in navigator) await Promise.all((await navigator.serviceWorker.getRegistrations()).map((r) => r.unregister()));
      }
      // サイトのリセット：インストール案内を再び出し、カレンダー・グッズの2カラムの分割率（持ち手）を初期値に戻す
      try {
        localStorage.removeItem("sm27-install-dismissed");
        localStorage.removeItem("sm27-board-w");
        localStorage.removeItem("sm27-goods-wish-w");
      } catch {}
      // 読み込み直すと吹き出しが消えるので、印を残して読み込み後に出す
      try {
        sessionStorage.setItem("sm27-refreshed", "1");
      } catch {}
      location.reload();
    } catch {
      refreshing = false;
      document.body.classList.remove("is-refreshing");
      toast(navigator.onLine ? "更新できませんでした。通信状況を確認してもう一度お試しください" : "オフラインのため更新できませんでした");
    }
  }

  function renderEvent(e) {
    if (e.allDay) {
      return `<button class="ev ev--allday${e.official ? "" : " ev--fan"}" data-ev="${e.id}">
        <span class="ev__inner">
          <span class="ev__meta">
            <span class="ev__time">${timeText(e)}</span>
            ${e.official ? `<span class="ev__badges">${badges(e)}</span>` : ""}
          </span>
          <span class="ev__title">${e.official ? "" : `<span class="ev__fan-label">${B.fan}</span>`}${br(e.title)}</span>
        </span>
      </button>`;
    }
    const start = toHour(e.start);
    const end = toHour(e.end);
    const top = e.open ? toHour(e.open) : start;
    const openPart = e.open
      ? `<span class="ev__open" style="height:${span(top, start)}">OPEN ${fmtTime(e, "open")}</span>`
      : "";
    const waitPart = e.wait
      ? `<div class="ev-wait" data-wait="${e.id}" role="button" tabindex="0" style="top:${pos(toHour(e.wait.start))};height:calc(${span(toHour(e.wait.start), top)} + 10px)">
          <span class="ev-wait__label">${e.wait.label}</span>
        </div>`
      : "";
    const lastEntry = e.lastEntry
      ? `<span class="ev__last" style="top:${span(top, toHour(e.lastEntry))}"><span class="ev__last-label">${L.lastEntry} ${hm(e.lastEntry)}</span></span>`
      : "";
    const marks = (e.marks ?? [])
      .map(
        (m) => `<div class="ev-mark" data-wait="${e.id}" style="top:${pos(toHour(m.time))}" title="${esc(m.detail)}">
          <span class="ev-mark__label">${br(m.label)} ${hm(m.time)}</span>
        </div>`
      )
      .join("");
    return `${waitPart}${marks}<button class="ev${e.official ? "" : " ev--fan"}${e.tentative === "end" ? " ev--tentative-end" : e.tentative ? " ev--tentative" : ""}" data-ev="${e.id}"
        style="top:${pos(top)};height:${span(top, end)}">
      ${openPart}
      <span class="ev__inner">
        <span class="ev__meta">
          <span class="ev__time">${e.live || e.range ? `${fmtTime(e, "start")} ▶ ${fmtTime(e, "end")}` : `START ${fmtTime(e, "start")}`}</span>
          ${e.official ? `<span class="ev__badges">${badges(e)}</span>` : ""}
        </span>
        <span class="ev__title">${e.official ? "" : `<span class="ev__fan-label">${B.fan}</span>`}${
          e.minTitle ? `<span class="ev__title-full">${br(e.title)}</span><span class="ev__title-min">${br(e.minTitle)}</span>` : br(e.title)
        }</span>
        ${e.sub ? `<span class="ev__sub">${br(e.sub)}</span>` : ""}
      </span>
      ${lastEntry}
    </button>`;
  }

  // 同じ内容で日付だけ違うイベント（LIVE の各日公演など）は1件にまとめて表示する
  const groupKey = (e) => [e.letter, e.title, e.sub, e.open, e.start, e.end].join("|");
  const dayLabel = (id) => {
    const d = days[dayIndex(id)];
    return d ? `${d.label}<small data-wd="${d.wd}">(${d.weekJa})</small>` : id;
  };
  // 予定の日付の並び（重複を除き、日付順）
  const daysText = (ds) => [...new Set(ds)].sort().map(dayLabel).join(" ・ ");

  function renderVenues() {
    $venueList.innerHTML = venues
      .map((v, vi) => {
        // 非公式の会場が並び始める所に、非公式イベントの表題を置く
        const fanTitle = v.fan && !venues[vi - 1]?.fan ? `<h2 class="section-title venue-list__title">${br(site.fanTitle)}</h2>` : "";
        const groups = [];
        events
          .filter((e) => e.letter === v.letter)
          .forEach((e) => {
            const g = groups.find((x) => x.key === groupKey(e));
            if (g) {
              g.ids.push(e.id);
              g.days.push(...e.days);
            } else groups.push({ key: groupKey(e), ids: [e.id], days: [...e.days], e });
          });
        const live = events.some((e) => e.letter === v.letter && e.live);
        // 予定が1件だけの会場（在線予測なし）は、枠で分けずにカードへ直接載せる
        const single = groups.length === 1 && !live ? groups[0] : null;
        const place = `<dt>${L.place}</dt><dd>${v.short ? `${br(v.name)}<br>` : ""}${br(v.address)}</dd>
            <dt>${L.station}</dt><dd>${br(v.station)}</dd>`;
        // 複数公演が並ぶカード：イベント名が共通なら見出しに出し、日付が共通なら見出しの下に1行で出す（各枠はシンプルに）
        const multi = !live && !single && groups.length > 1;
        const commonTitle = multi && groups.every((g) => g.e.title === groups[0].e.title) ? groups[0].e.title : "";
        const dayText = (g) => daysText(g.days);
        // 1件だけでも、イベント名が会場の見出しと違うとき（メインイベントなど）は、見出しをイベント名にして会場名を小さく添える
        const singleTitle = single && single.e.title !== (v.short ?? v.name) ? single.e.title : "";
        const cardTitle = (commonTitle || singleTitle).replace(/\n/g, " ");
        const commonDays = multi && groups.every((g) => dayText(g) === dayText(groups[0])) ? dayText(groups[0]) : "";
        // 値段は「最寄り」の下に並べる。複数公演のカードでは、全公演で同じときだけカードに出す
        const commonPrice = multi && groups.every((g) => JSON.stringify(g.e.price) === JSON.stringify(groups[0].e.price)) ? groups[0].e.price : undefined;
        // note も全公演で同じならカードに1回だけ出し、各枠には出さない
        const commonNote = multi && groups.every((g) => g.e.note === groups[0].e.note) ? groups[0].e.note : "";
        // リンクも全公演で同じならカードの末尾に1回だけ出す
        const commonLinks = multi && groups.every((g) => JSON.stringify(g.e.links) === JSON.stringify(groups[0].e.links)) ? groups[0].e.links ?? [] : [];
        const priceRows = priceRow(single ? single.e.price : commonPrice);
        const list = live
          ? renderLiveHead(groups)
          : single
          ? renderVenueEventBody(single.e, single.days, place + priceRows, { simple: true })
          : `${commonDays ? `<p class="vc-days">${commonDays}</p>` : ""}<dl class="venue-card__info">${place}${priceRows}</dl>${noteBlocks(commonNote)}
            <ul class="vc-events">${groups.map(({ ids, days: ds, e }) => renderVenueEvent(e, ids, ds, { simple: true, commonTitle, commonDays, hideNote: !!commonNote, hideLinks: commonLinks.length > 0 })).join("")}</ul>${commonLinks.length ? linkButtons(commonLinks) : ""}`;
        const flatIds = single ? single.ids : live ? groups.flatMap((g) => g.ids) : null;
        return `${fanTitle}<article class="venue-card theme-${v.theme}${v.fan ? " venue-card--fan" : ""}${live ? " venue-card--wide venue-card--live" : ""}${single ? " venue-card--single" : ""}" id="venue-${v.letter}"${
          flatIds ? ` data-ids="${flatIds.join(" ")}"` : ""
        }>
          <h3 class="venue-card__name"><span class="venue-card__letter">${v.letter}</span>${v.fan ? `${badge("fan", B.fan)} ` : ""}${cardTitle ? `${br(cardTitle)}<small class="venue-card__area">${br(v.name)}</small>` : `${headName(v)}<small class="venue-card__area">${br(v.area)}</small>`}</h3>
          ${list}
          ${
            live
              ? `<div class="train-live" id="train-live">
                  <div id="trainLive"></div>
                </div>`
              : ""
          }
        </article>`;
      })
      .join("");
  }

  // 注記。改行（\n と <br>）ごとに別の段落（左線つき）に分けて描画する
  const noteBlocks = (note) =>
    String(note ?? "")
      .split(/\n|<br\s*\/?>/i)
      .filter((t) => t.trim())
      .map((t) => `<p class="vc-ev__note">${br(t)}</p>`)
      .join("");

  // リンクのボタン列（links は { label, url } の配列）
  const linkButtons = (links) =>
    `<div class="vc-ev__links">${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${br(l.label)} ↗</a>`).join("")}</div>`;

  // 値段の行（price は文字列、または複数行の配列）
  const priceRow = (price) =>
    price ? `<dt>${L.price}</dt><dd>${[].concat(price).map(br).join("<br>")}</dd>` : "";

  // 雪ミク電車：運行期間・時間・注記・リンクだけを見出しの下に置く（在線予測はその下）
  function renderLiveHead(groups) {
    const e = groups[0].e;
    const links = e.links ?? [];
    const timeLine = groups.length > 1
      ? groups.map((g) => `${g.e.sub ? `${br(g.e.sub)} ` : ""}${hm(g.e.start)} – ${hm(g.e.end)}`).join(" ／ ")
      : `${hm(e.start)} – ${hm(e.end)}`;
    return `<p class="vc-live__period">${br(e.period)}</p>
      <p class="vc-live__time">${timeLine}</p>
      ${e.price ? `<dl class="venue-card__info vc-live__info">${priceRow(e.price)}</dl>` : ""}
      ${noteBlocks(e.note)}
      ${linkButtons(links)}`;
  }

  function renderVenueEvent(e, ids, ds, opts) {
    return `<li class="vc-ev" id="ev-${ids[0]}" data-ids="${ids.join(" ")}">${renderVenueEventBody(e, ds, undefined, opts)}</li>`;
  }

  // place を渡すと会場カードに直接載せる形（タイトルは見出しと重複するので省き、時間の下に場所・最寄りを並べる）
  // opts.simple: 複数公演カードの枠（バッジなし・日付とイベント名は共通なら省く・終演は出さない）
  function renderVenueEventBody(e, ds, place, opts = {}) {
    const links = e.links ?? [];
    const times = [
      e.open && [L.open, fmtTime(e, "open")],
      [
        e.open ? L.startWithOpen : L.startOnly,
        e.allDay ? L.unannounced : opts.simple && e.showEnd ? fmtTime(e, "start") : opts.simple && e.tentative ? `${fmtTime(e, "start")} 〜` : `${fmtTime(e, "start")} – ${fmtTime(e, "end")}`,
      ],
      // showEnd：終演を開演とは別の行で出す（仮の終演は斜線を使わず「（目安）」を付ける）
      opts.simple && e.showEnd && [L.endTime, e.tentative ? `${hm(e.end)}<span class="vc-time__note">（目安）</span>` : hm(e.end)],
      e.lastEntry && [L.lastEntry, hm(e.lastEntry)],
    ].filter(Boolean);
    const wait = e.wait
      ? `<details class="vc-wait" id="wait-${e.id}">
          <summary>${e.wait.summary}</summary>
          <div class="vc-wait__body">
            ${
              e.wait.image
                ? `<a class="vc-image" href="${esc(e.wait.source ?? e.wait.image)}" target="_blank" rel="noopener">
                    <img src="${esc(e.wait.image)}" alt="${esc(e.wait.imageAlt)}"${e.wait.imageSize ? ` width="${e.wait.imageSize[0]}" height="${e.wait.imageSize[1]}"` : ""} loading="lazy" decoding="async">
                  </a>`
                : ""
            }
            ${(e.marks ?? [])
              .map((m) => `<p class="vc-wait__mark"><span class="ev-mark__label">${br(m.label)} ${hm(m.time)}</span>${br(m.detail)}</p>`)
              .join("")}
            ${noteBlocks(e.wait.imageNote)}
          </div>
        </details>`
      : "";
    const head = opts.simple
      ? opts.commonDays
        ? ""
        : `<div class="vc-ev__head"><span class="vc-ev__days">${daysText(ds)}</span></div>`
      : `<div class="vc-ev__head">
        <span class="vc-ev__days">${daysText(ds)}</span>
        <span class="ev__badges">${badges(e)}</span>
      </div>`;
    const title = opts.commonTitle ? br(e.sub ?? "") : `${br(e.title)}${e.sub ? ` <small>${br(e.sub)}</small>` : ""}`;
    return `
      ${head}
      ${
        place
          ? `<dl class="venue-card__info vc-single__info">${times.map(([k, val]) => `<dt>${k}</dt><dd${val === L.unannounced ? "" : ' class="vc-time"'}>${val}</dd>`).join("")}${place}</dl>`
          : `<p class="vc-ev__title">${title}</p>
      <dl class="vc-ev__times">${times.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join("")}</dl>`
      }
      ${opts.hideNote ? "" : noteBlocks(e.note)}
      ${noteBlocks(e.lead)}
      ${wait}
      ${opts.hideLinks ? "" : linkButtons(links)}`;
  }

  // 予定のタップで、下の会場カード（venue-○○）へ移動し、該当イベントを強調する
  function showEvent(id) {
    const el = $venueList.querySelector(`[data-ids~="${CSS.escape(id)}"]`);
    if (!el) return;
    window.TT_TRAIN_ENSURE?.();
    el.closest(".venue-card").scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
  }

  function showWait(id) {
    const el = document.getElementById("wait-" + id);
    if (!el) return;
    el.open = true;
    window.TT_TRAIN_ENSURE?.();
    el.closest(".venue-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // 現在時刻ライン（イベント期間中のみ表示）
  function updateNow() {
    const $now = $tt.querySelector(".tt-now");
    const { dateId, min } = nowJST();
    const hour = min / 60;
    const i = dayIndex(dateId);
    const visible = i >= 0 && hour >= range.start && hour <= range.end;
    $now.hidden = !visible;
    if (visible) {
      $now.style.gridRow = bodyRow(i);
      $now.style.marginTop = pos(hour);
    }
  }

  // 日付ジャンプ: 該当日の本体の先頭が日付帯の直下に来るようにスクロール
  // 各日の時刻軸（埋め草の日を除く）
  const axes = () => [...$tt.querySelectorAll(".tt-axis:not(.tt-ghost)")];
  // 測った値（帯・見出しの高さ、各日の位置）は覚えておき、画面の大きさ・拡大縮小・フォントの読み込みのときだけ測り直す
  // （スクロールのたびに測ると、そのたびにレイアウトを確かめることになる）
  let measured = null;
  const invalidate = () => (measured = null);
  const measure = () => {
    if (measured) return measured;
    const list = axes();
    const bandH = $tt.querySelector(".tt-day").offsetHeight;
    const headH = $tt.querySelector(".tt-head-cell").offsetHeight;
    return (measured = { bands: $tt.querySelectorAll(".tt-day"), tops: list.map((a) => a.offsetTop), bandH, headH, sticky: headH + bandH });
  };
  const stickyOffset = () => measure().sticky;

  function scrollToDay(id, hour, behavior = "smooth") {
    const col = axes()[dayIndex(id)];
    const hourPx = col.offsetHeight / (range.end - range.start);
    const offset = hour ? (hour - range.start) * hourPx : 0;
    const top = col.offsetTop - stickyOffset() + offset;
    $scroll.scrollTo({ top, behavior });
  }

  // 日付ボタンで選んだ日は、ユーザーが自分でスクロールするまで選択状態を保つ
  // （縮小時など、最後の日の先頭まで届かず下端で止まる場合でも選んだ日を表示する）
  let pinnedDay = null;
  // 日付ラベル：列が会場見出しに着いたら、そのラベルがシュッと上端へ上がり、前の日のラベルは上へ押し出される（時間で動くイージング）。
  // lift＝自分の位置から上端へ上がった割合、out＝上へ押し出された割合（どちらも 0〜1）
  let labelDay = 0;
  let labelRaf = 0;
  const lift = [];
  const out = [];
  let labelInit = true;
  function setLabelDay(i) {
    // 最初の1回は動かさずに、そのまま目標の位置に置く（開いたときの動きは見せない。毎コマの測り直しも避ける）
    if (labelInit) {
      labelInit = false;
      labelDay = i;
      $tt.querySelectorAll(".tt-day").forEach((_, k) => {
        lift[k] = k <= i ? 1 : 0;
        out[k] = k < i ? 1 : 0;
      });
      return;
    }
    if (i === labelDay) return;
    labelDay = i;
    if (!labelRaf) labelRaf = requestAnimationFrame(stepLabels);
  }
  function stepLabels() {
    labelRaf = 0;
    const bands = $tt.querySelectorAll(".tt-day");
    let moving = false;
    bands.forEach((_, i) => {
      const l = i <= labelDay ? 1 : 0;
      const o = i < labelDay ? 1 : 0;
      lift[i] = (lift[i] ?? 0) + (l - (lift[i] ?? 0)) * 0.28;
      out[i] = (out[i] ?? 0) + (o - (out[i] ?? 0)) * 0.28;
      if (Math.abs(l - lift[i]) < 0.01) lift[i] = l;
      else moving = true;
      if (Math.abs(o - out[i]) < 0.01) out[i] = o;
      else moving = true;
    });
    paintLabels();
    if (moving) labelRaf = requestAnimationFrame(stepLabels);
  }
  const painted = [];
  function paintLabels() {
    const { bands, bandH, headH } = measure();
    bands.forEach((band, i) => {
      // 2日目以降の帯は CSS で会場見出しの高さ分だけ早く上端に貼り付く（スクロールと同じ動きなので震えない）。
      // ラベルは自然な位置（見出しの高さ分下）から、時間で上端へ上がる。スクロール位置は使わない
      const dy = (i ? headH * (1 - (lift[i] ?? 0)) : 0) - bandH * (out[i] ?? 0);
      const v = dy ? `translateY(${dy}px)` : "";
      if (painted[i] === v) return; // 変わらないときは書かない
      painted[i] = v;
      band.firstElementChild.style.transform = v;
    });
  }

  let shownChip = -1;
  function updateActiveChip() {
    const top = $scroll.scrollTop;
    const { tops, sticky } = measure();
    let active = 0;
    tops.forEach((t, i) => {
      if (t - sticky <= top + 1) active = i;
    });
    // 下端まで来ていれば最後の日
    if ($scroll.scrollTop + $scroll.clientHeight >= $scroll.scrollHeight - 2) active = tops.length - 1;
    if (pinnedDay != null) active = pinnedDay; // 日付ボタンで移動中は、着いてからではなく押した時点から日付バーを動かす
    setLabelDay(active);
    if (active !== shownChip) {
      shownChip = active;
      $dayNav.querySelectorAll(".day-chip").forEach((c, i) => c.classList.toggle("is-active", i === active));
    }
    paintLabels();
  }

  $dayNav.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-day]");
    if (!btn) return;
    pinnedDay = dayIndex(btn.dataset.day);
    scrollToDay(btn.dataset.day);
    updateActiveChip();
  });
  const unpin = () => (pinnedDay = null);
  ["touchstart", "wheel", "keydown", "pointerdown"].forEach((t) => $scroll.addEventListener(t, unpin, { passive: true }));

  // スクロールのたびに積まず、1フレームに1回だけ更新する
  let chipRaf = 0;
  $scroll.addEventListener(
    "scroll",
    () => {
      if (chipRaf) return;
      chipRaf = requestAnimationFrame(() => {
        chipRaf = 0;
        updateActiveChip();
      });
    },
    { passive: true }
  );

  $tt.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-refresh]")) return hardRefresh();
    if (ev.target.closest("[data-sort]")) return toggleSort();
    const goto = ev.target.closest("[data-goto-day]");
    if (goto) {
      pinnedDay = dayIndex(goto.dataset.gotoDay);
      scrollToDay(goto.dataset.gotoDay);
      return updateActiveChip();
    }
    const mv = ev.target.closest("[data-move]");
    if (mv) return moveVenue(...mv.dataset.move.split(":").map((x, i) => (i ? Number(x) : x)).slice(0, 2));
    const vis = ev.target.closest("[data-vis]");
    if (vis) return toggleVenue(vis.dataset.vis);
    if (sorting) return; // 並べ替え中は予定を開かない
    const wait = ev.target.closest("[data-wait]");
    if (wait) return showWait(wait.dataset.wait);
    const btn = ev.target.closest("[data-ev]");
    if (btn) showEvent(btn.dataset.ev);
  });

  $tt.addEventListener("keydown", (ev) => {
    const wait = ev.target.closest("[data-wait]");
    if (wait && (ev.key === "Enter" || ev.key === " ")) {
      ev.preventDefault();
      showWait(wait.dataset.wait);
    }
  });

  // 表が画面外にあるときだけ「表へ戻る」ボタンを出す
  const $board = document.querySelector(".board");
  new IntersectionObserver(([entry]) => ($toBoard.hidden = entry.isIntersecting), { threshold: 0.15 }).observe($board);
  $toBoard.addEventListener("click", () => $board.scrollIntoView({ behavior: "smooth" }));

  // ---------- 拡大縮小（縦ピンチ＝時間方向、横ピンチ＝会場列の幅。リロードで元に戻る） ----------
  const ZOOM = { hour: [28, 220], col: [75, 420] };
  const clamp = (v, [lo, hi]) => Math.min(hi, Math.max(lo, v));
  // スマホで開いたときは、会場列の幅も1時間の高さも、最小の縮小から始める
  // （横スクロールを減らし、1日の流れと会場を一目で見渡せるように）
  // （2カラムでも、1時間の高さは最小の縮小から始める。会場列の幅はそのまま）
  if (matchMedia("(max-width: 640px)").matches) $tt.style.setProperty("--colmin", `${ZOOM.col[0]}px`);
  // スマホは最小、2カラムは最小から1段階（1段階＝1.2倍）広げた高さ（偶数pxに丸める）
  const startHour = matchMedia("(max-width: 640px)").matches ? ZOOM.hour[0] : Math.round((ZOOM.hour[0] * 1.2) / 2) * 2;
  $tt.style.setProperty("--hour", `${startHour}px`);
  const cssPx = (name) => parseFloat(getComputedStyle($tt).getPropertyValue(name));
  const colWidth = () => $tt.querySelector(".tt-col").getBoundingClientRect().width;
  const hourPx = () => cssPx("--hour");

  // 最後の日が画面より短いと、下端で止まって日付帯が上端まで届かない。
  // 最後の日の先頭を上端に出せるだけ、次の日（ghost）で下を埋める。1日分でも足りない高い画面では、残りを余白にする
  const fitTail = () => {
    const last = axes().at(-1);
    const bandH = measure().bandH;
    const fill = Math.ceil($scroll.clientHeight - stickyOffset() - last.offsetHeight - bandH);
    const show = fill > 0;
    $tt.classList.toggle("no-ghost", !show);
    $tt.style.setProperty("--ghost-band", show ? `${bandH}px` : "0px");
    $tt.style.setProperty("--ghost", `${show ? Math.min(fill, last.offsetHeight) : 0}px`);
    $tt.style.paddingBottom = `${Math.max(12, fill - last.offsetHeight)}px`;
  };

  // 縮小時は予定ブロックの表示を簡略化する。
  // live（ピンチの途中）は予定カードの収まりを測らない（全カードを何度も測るので、毎コマだとコマ落ちする）。指を離したときに測る
  // skipTail: 呼ぶ前に fitTail をすませているとき（拡大縮小。1コマの中で2回測らない）
  const updateDensity = (live = false, skipTail = false) => {
    if (!skipTail) fitTail();
    if (!live) fitEvents();
  };

  // 予定カードの内容（OPEN 帯＋文字）が高さに収まらないとき、バッジ→サブタイトル→時刻→OPEN の文字の順に隠し、最後はタイトルだけにする。
  // それでも収まらず、短いタイトル（minTitle）があれば、それに差し替える（非公式のラベルは常に出す）。
  // OPEN の文字を消すと帯は背景に回り、タイトルが上に詰まる。
  // 文字の大きさがカードの高さに比例するため、境目で出たり消えたりしないよう、一度隠したものを戻すには余裕（SLACK）を要求する
  const HIDE = ["ev--nobadge", "ev--nosub", "ev--notime", "ev--noopentext", "ev--mintitle"];
  const SLACK = 10;
  // 1枚ずつ「隠す→測る」を繰り返すとカードの数だけレイアウトの再計算が起きるので、
  // 全カードまとめて隠してからまとめて測る（段階ごとに再計算1回）
  const fitEvents = () => {
    const items = [...$tt.querySelectorAll(".ev:not(.ev--allday)")]
      .map((ev) => ({ ev, inner: ev.querySelector(".ev__inner"), open: ev.querySelector(".ev__open"), prev: Number(ev.dataset.fit ?? 0) }))
      .filter((it) => it.inner);
    const apply = (it, level, noOpenText) => HIDE.forEach((c, i) => it.ev.classList.toggle(c, i < level || (i === 3 && noOpenText)));
    // OPEN の帯が文字より低いときは、最初から文字を消す
    items.forEach((it) => apply(it, 0, false));
    items.forEach((it) => (it.tiny = !!it.open && it.open.offsetHeight < parseFloat(getComputedStyle(it.open).fontSize) * 1.6));
    let pending = items;
    for (let level = 0; level < HIDE.length && pending.length; level++) {
      pending.forEach((it) => apply(it, level, it.tiny));
      pending = pending.filter((it) => {
        const openH = it.ev.classList.contains("ev--noopentext") ? 0 : it.open?.offsetHeight ?? 0;
        if (openH + it.inner.offsetHeight > it.ev.clientHeight - (level < it.prev ? SLACK : 0)) return true;
        it.level = level;
        return false;
      });
    }
    pending.forEach((it) => {
      apply(it, HIDE.length, it.tiny);
      it.level = HIDE.length;
    });
    items.forEach((it) => (it.ev.dataset.fit = it.level));
  };

  // 拡大率 ky（縦）/ kx（横）を、開始時の大きさ base に掛けて適用。
  // 開始時に from（画面の座標）の下にあった内容が、anchor の位置に来るようにスクロール位置を補正する（ピンチは指の中点についてくる）
  function applyZoom(base, kx, ky, anchor, from = anchor, live = false) {
    const rect = $scroll.getBoundingClientRect();
    // 1時間の高さは偶数のpxに丸める（正時・30分の横線が小数pxにかかってにじみ、太さがそろわなくなるため）
    const hour = Math.round(clamp(base.hour * ky, ZOOM.hour) / 2) * 2;
    const col = clamp(base.col * kx, ZOOM.col);
    $tt.style.setProperty("--hour", `${hour}px`);
    $tt.style.setProperty("--colmin", `${col.toFixed(1)}px`);
    invalidate();
    const rx = colWidth() / base.col; // 列の幅を測ってから（測ったあとに書くと、もう一度レイアウトが走る）
    fitTail(); // スクロール位置を入れる前に余白を直す（足りないと下端で切られる）
    const ry = hour / base.hour;
    $scroll.scrollTop = zoomedY(base, base.top + from.y - rect.top, ry) - (anchor.y - rect.top);
    $scroll.scrollLeft = zoomedX(base, base.left + from.x - rect.left, rx) - (anchor.x - rect.left);
    updateDensity(live, true);
  }

  // 表の中の座標が、拡大後にどこへ移るか。伸び縮みするのは各日の時間の部分と会場列だけで、
  // 会場見出し・日付帯・時刻軸は大きさが変わらない（全体に倍率を掛けると、下の日ほど指の下の内容がずれて、拡大が速く・ガタガタに見える）
  const zoomedY = (base, y, ry) => {
    const bodyH = (range.end - range.start) * base.hour;
    const i = base.bodyTops.findLastIndex((t) => t <= y);
    if (i < 0) return y;
    return y + (i * bodyH + Math.min(y - base.bodyTops[i], bodyH)) * (ry - 1);
  };
  const zoomedX = (base, x, rx) => (x > base.colLeft ? base.colLeft + (x - base.colLeft) * rx : x);

  const zoomBase = () => ({
    hour: hourPx(),
    col: colWidth(),
    top: $scroll.scrollTop,
    left: $scroll.scrollLeft,
    bodyTops: axes().map((a) => a.offsetTop),
    colLeft: $tt.querySelector(".tt-col").offsetLeft,
  });

  // タッチのピンチ
  let pinch = null;
  const spread = (t) => {
    const dx = Math.abs(t[0].clientX - t[1].clientX);
    const dy = Math.abs(t[0].clientY - t[1].clientY);
    return { dx, dy, d: Math.hypot(dx, dy), x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 };
  };
  // 指の間隔の変化（会場マップ map/map.js と同じ二点間の距離）を、指の向きに応じて縦と横に振り分ける。
  // 縦向きなら時間方向だけ、横向きなら列の幅だけ、斜めなら両方が同じ割合で動く。
  // 向きは連続的に変わるので、縦横の軸ごとに間隔を測る方式のように、指の開きが小さい軸で急に拡大率が跳ねたり止まったりしない。
  // 縦横に近い向きでは、指の少しの傾きで逆の軸まで動かないよう、傾きが小さいうちは振り分けない
  const axisWeights = (s) => {
    const r = Math.min(s.dx, s.dy) / Math.max(s.dx, s.dy);
    const minor = Math.min(1, Math.max(0, (r - 0.3) / 0.4));
    return { wx: s.dx >= s.dy ? 1 : minor, wy: s.dy >= s.dx ? 1 : minor };
  };
  const logRange = (base, range) => [Math.log(range[0] / base), Math.log(range[1] / base)];
  $scroll.addEventListener(
    "touchstart",
    (ev) => {
      if (mine(ev).length !== 2) return;
      const s = spread(mine(ev));
      pinch = { prev: s, from: s, base: zoomBase(), lx: 0, ly: 0, raf: 0 };
    },
    { passive: true }
  );
  $scroll.addEventListener(
    "touchmove",
    (ev) => {
      if (!pinch || mine(ev).length !== 2) return;
      ev.preventDefault();
      const now = spread(mine(ev));
      // 指がほぼ重なっているときは向きも比率も定まらないので、何もしない
      if (pinch.prev.d >= 20 && now.d >= 20) {
        const dl = Math.log(now.d / pinch.prev.d);
        const { wx, wy } = axisWeights(now);
        const [xlo, xhi] = logRange(pinch.base.col, ZOOM.col);
        const [ylo, yhi] = logRange(pinch.base.hour, ZOOM.hour);
        // 上限・下限に当たった分は溜めない（戻すとすぐ動き出す）
        pinch.lx = Math.min(xhi, Math.max(xlo, pinch.lx + dl * wx));
        pinch.ly = Math.min(yhi, Math.max(ylo, pinch.ly + dl * wy));
        pinch.prev = now;
      } else if (now.d >= 20) pinch.prev = now;
      const kx = Math.exp(pinch.lx);
      const ky = Math.exp(pinch.ly);
      cancelAnimationFrame(pinch.raf);
      const { base, from } = pinch;
      pinch.raf = requestAnimationFrame(() => applyZoom(base, kx, ky, now, from, true));
    },
    { passive: false }
  );
  const endPinch = (ev) => {
    if (!pinch || mine(ev).length >= 2) return;
    pinch = null;
    requestAnimationFrame(fitEvents); // ピンチの途中で省いた、予定カードの収まりを測る（最後のコマを描いた後に）
    updateActiveChip();
  };
  $scroll.addEventListener("touchend", endPinch);
  $scroll.addEventListener("touchcancel", endPinch);
  // 表を下までスクロールしきったら、同じ指の動きのままボトムバー下のページ側へスクロールをつなぐ
  // （iOS はブラウザ任せだと一度跳ね返ってからでないとつながらないため、自前で渡す）
  // 指を離したあとの慣性もブラウザ任せにできないので、離す直前の速度から自前で減速させながら続ける
  let lastY = null;
  let lastT = 0;
  let velocity = 0; // px/ms（ページを動かす向きが正）
  let handed = false; // この指の動きでページ側を動かしたか
  let momentumRaf = 0;
  const startMomentum = (v) => {
    let prev = performance.now();
    const step = (now) => {
      const dt = now - prev;
      prev = now;
      const before = window.scrollY;
      window.scrollBy(0, v * dt);
      v *= Math.pow(0.995, dt); // 時間あたりの減衰（約1.5秒で止まる）
      if (Math.abs(v) > 0.02 && window.scrollY !== before) momentumRaf = requestAnimationFrame(step);
    };
    momentumRaf = requestAnimationFrame(step);
  };
  $scroll.addEventListener(
    "touchstart",
    (ev) => {
      cancelAnimationFrame(momentumRaf);
      lastY = mine(ev).length === 1 ? mine(ev)[0].clientY : null;
      lastT = ev.timeStamp;
      velocity = 0;
      handed = false;
    },
    { passive: true }
  );
  $scroll.addEventListener(
    "touchend",
    (ev) => {
      if (handed && mine(ev).length === 0 && ev.timeStamp - lastT < 80 && Math.abs(velocity) > 0.1) startMomentum(velocity);
      handed = false;
    },
    { passive: true }
  );
  $scroll.addEventListener(
    "touchmove",
    (ev) => {
      if (mine(ev).length !== 1 || lastY === null) return;
      const y = mine(ev)[0].clientY;
      const dy = y - lastY; // 負＝指を上へ（内容は下へ進む）
      lastY = y;
      const atBottom = $scroll.scrollTop + $scroll.clientHeight >= $scroll.scrollHeight - 1;
      if (!twoCol.matches && ((dy < 0 && atBottom) || (dy > 0 && window.scrollY > 0))) {
        ev.preventDefault();
        window.scrollBy(0, -dy);
        const dt = ev.timeStamp - lastT;
        if (dt > 0) velocity = 0.8 * velocity + 0.2 * (-dy / dt);
        handed = true;
      } else {
        handed = false;
      }
      lastT = ev.timeStamp;
    },
    { passive: false }
  );
  // PC: マウスホイールも同様。overscroll-behavior: none のため、表の下端（と、ページが下がっている間の上向き）はページ側へ渡す
  // 下向きは表→ページ、上向きはページ→表の順に、渡された量を使い切る
  // PC の2カラム表示では右カラムが別のスクロールなので、表の端でつながない
  const wheelChain = (dy) => {
    if (twoCol.matches) {
      $scroll.scrollTop += dy;
      return;
    }
    if (dy > 0) {
      const room = $scroll.scrollHeight - $scroll.clientHeight - $scroll.scrollTop;
      const inner = Math.min(dy, Math.max(0, room));
      if (inner) $scroll.scrollTop += inner;
      if (dy > inner) window.scrollBy(0, dy - inner);
    } else {
      const outer = Math.max(dy, -window.scrollY);
      if (outer) window.scrollBy(0, outer);
      if (dy < outer) $scroll.scrollTop += dy - outer;
    }
  };
  // マウスのホイール（1目盛りが大きい）は、表とページをまたいで1本のなめらかなスクロールとして動かす。
  // 表の中はブラウザ標準のなめらかなスクロール、ページ側は一気に動く…という継ぎ目をなくすため
  let wheelPending = 0;
  let wheelRaf = 0;
  let wheelPrev = 0;
  const wheelStep = (now) => {
    const dt = Math.min(50, now - wheelPrev);
    wheelPrev = now;
    let dy = wheelPending * (1 - Math.exp(-dt / 70)); // 約0.2秒で収まる
    dy = Math.abs(wheelPending) <= 1 ? wheelPending : dy > 0 ? Math.max(1, Math.round(dy)) : Math.min(-1, Math.round(dy));
    const beforeIn = $scroll.scrollTop;
    const beforeOut = window.scrollY;
    wheelChain(dy);
    const moved = $scroll.scrollTop !== beforeIn || window.scrollY !== beforeOut;
    wheelPending = moved ? wheelPending - dy : 0; // 端に着いたら残りは捨てる
    wheelRaf = Math.abs(wheelPending) >= 0.5 ? requestAnimationFrame(wheelStep) : 0;
  };
  $scroll.addEventListener(
    "wheel",
    (ev) => {
      if (ev.ctrlKey || ev.shiftKey || !ev.deltaY) return;
      const px = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? window.innerHeight : 1;
      const dy = ev.deltaY * px;
      const notch = ev.deltaMode !== 0 || Math.abs(ev.deltaY) >= 40;
      if (notch || wheelRaf) {
        ev.preventDefault();
        if (Math.sign(dy) !== Math.sign(wheelPending)) wheelPending = 0; // 逆向きに回したら即座に切り替える
        wheelPending += dy;
        if (!wheelRaf) {
          wheelPrev = performance.now() - 16;
          wheelRaf = requestAnimationFrame(wheelStep);
        }
        return;
      }
      // トラックパッドは細かく届くので、表の端を越える分だけその場でページへ渡す
      if (twoCol.matches) return;
      const atBottom = $scroll.scrollTop + $scroll.clientHeight >= $scroll.scrollHeight - 1;
      if (!((dy > 0 && atBottom) || (dy < 0 && window.scrollY > 0))) return;
      ev.preventDefault();
      wheelChain(dy);
    },
    { passive: false }
  );

  // PC: Ctrl+ホイール（トラックパッドのピンチ）で縦、Ctrl+Shift+ホイールで横
  // マウスのホイールは1目盛りが大きい（deltaY ≒ 100）ので、トラックパッドより係数を小さくして1目盛り≒1.1倍にする。
  // 1時間の高さは偶数pxに丸めるため、小さな変化が丸めで消えないよう、縦の目標値は小数のまま持ち回す
  let wheelHour = null;
  $scroll.addEventListener(
    "wheel",
    (ev) => {
      if (!ev.ctrlKey) return;
      ev.preventDefault();
      const delta = ev.deltaY || ev.deltaX;
      const notch = ev.deltaMode === 1 || Math.abs(delta) >= 40;
      const k = Math.exp(-delta * (notch ? 0.001 : 0.01));
      const base = zoomBase();
      let kx = 1;
      let ky = 1;
      if (ev.shiftKey) kx = k;
      else {
        if (wheelHour == null || Math.abs(wheelHour - base.hour) > 2) wheelHour = base.hour; // 他の操作で変わっていたら現在値から
        wheelHour = clamp(wheelHour * k, ZOOM.hour);
        ky = wheelHour / base.hour;
      }
      applyZoom(base, kx, ky, { x: ev.clientX, y: ev.clientY });
    },
    { passive: false }
  );


  // 最終更新日時（例: 2026年10月22日 4:54）
  if (updatedAt) {
    const [, y, mo, d, h, mi] = updatedAt.match(/(\d+)-(\d+)-(\d+) (\d+):(\d+)/).map(Number);
    document.getElementById("updatedAt").innerHTML =
      `${site.updatedPrefix}<time datetime="${updatedAt.replace(" ", "T")}+09:00">${y}年${mo}月${d}日 ${h}:${String(mi).padStart(2, "0")}</time>`;
  }

  renderStatic();
  renderNav();
  renderBoard();
  updateDensity();
  // resize は1フレームに1回にまとめる（スマホはアドレスバーの出入りでも起きる）。予定カードの収まりは、幅が変わったときだけ測り直す
  // （高さだけが変わったときは、カードの大きさは変わらない）
  let resizeRaf = 0;
  let fitW = innerWidth;
  window.addEventListener("resize", () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      syncSplit?.();
      invalidate();
      fitTail();
      if (fitW !== innerWidth) {
        fitW = innerWidth;
        fitEvents();
      }
    });
  });
  document.getElementById("split")?.addEventListener("resized", fitEvents);
  // Webフォント読み込みで文字の大きさが変わるため（フォントの CSS は後から非同期で読み込むので、読み込み完了のたびに測り直す）
  const refit = () => {
    invalidate();
    fitEvents();
  };
  document.fonts?.ready.then(refit);
  document.fonts?.addEventListener?.("loadingdone", refit);

  // URL の #日付、またはイベント当日なら現在時刻付近を初期表示
  const hashId = location.hash.slice(1);
  const { dateId, min } = nowJST();
  if (dayIndex(hashId) >= 0) scrollToDay(hashId, null, "instant");
  else if (dayIndex(dateId) >= 0) scrollToDay(dateId, Math.max(range.start, min / 60 - 1), "instant");
  updateActiveChip();
  document.documentElement.classList.add("is-ready");

  setInterval(updateNow, 60 * 1000);

  // 更新ボタンで読み込み直したあと、成功を知らせる
  try {
    if (sessionStorage.getItem("sm27-refreshed") === "1") {
      sessionStorage.removeItem("sm27-refreshed");
      toast("更新に成功しました！", 4000);
    }
  } catch {}

  // 起動時に一度だけ data.js の最終更新日時を確かめ、新しい情報があれば読み込み直す
  // （sessionStorage の印で、取得できなかった場合などに読み込み直しを繰り返さないようにする）
  (async () => {
    if (!navigator.onLine) return;
    try {
      if (sessionStorage.getItem("sm27-update-checked") === "1") return;
      sessionStorage.setItem("sm27-update-checked", "1");
      const res = await fetch("data.js", { cache: "no-cache" });
      if (!res.ok) return;
      const latest = (await res.text()).match(/updatedAt:\s*"([^"]+)"/)?.[1];
      if (latest && latest !== updatedAt) location.reload();
    } catch {}
  })();
})();
