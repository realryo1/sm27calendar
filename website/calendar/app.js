// カレンダー（枠の index.html の中の iframe）。サイドバー・更新の処理は枠（../assets/js/nav.js・refresh.js）が受け持ち、ここは postMessage でやりとりする（下の「枠とのやりとり」）
(() => {
  const { updatedAt } = window.TT_DATA;
  const site = { ...window.TT_DATA.site, ...window.TT_YEAR.event };
  const { range, defaultDay, days: rawDays, events: rawEvents, collabs = [] } = window.TT_YEAR.calendar;
  const { esc, nl, toMin, nowJST, dayInfo } = window.TT_UTIL;
  // data.js の画像などのパスはサイトの一番上から書いているので、ここ（calendar/）から見た場所に直す
  const asset = (p) => new URL(p, new URL("../", location.href)).href;
  // 枠（../assets/js/nav.js）へ伝える（やりとりの名前は sm27: "calendar"。中身は下の「枠とのやりとり」）
  const TALK = "calendar";
  const tell = (msg) => parent !== window && parent.postMessage({ sm27: TALK, ...msg }, TT_UTIL.msgOrigin);
  // 会期（from / to）から、表示する日のうちその間の日（days）・初日と最終日・会期の文字（表示する日より長く続くときだけ）を作る。
  // 雪ミク電車（live）は train.period を会期にし、公演の dayType で平日・土日祝に振り分ける。days も会期も無い予定は表示する日すべてに出す
  const T = window.TT_TRAIN;
  const jaDate = (id) => `${id.slice(0, 4)}年${Number(id.slice(5, 7))}月${Number(id.slice(8))}日（${dayInfo(id).weekJa}）`;
  const withDays = (e) => {
    if (e.days) return e;
    const { from, to } = e.live ? { from: T.period.start, to: T.period.end } : e;
    const days = rawDays.filter((d) => (!from || d >= from) && (!to || d <= to) && (!e.dayType || T.dayType(d) === e.dayType));
    const longer = from && to && (from < rawDays[0] || to > rawDays.at(-1));
    return { firstDay: from, lastDay: to, period: longer ? `${jaDate(from)}～${jaDate(to)}` : undefined, ...e, days };
  };
  // sessions を持つ予定は、共通項目に公演ごとの項目を重ねて、公演ごとの予定に展開する
  const events = rawEvents.flatMap(({ sessions, ...common }) => (sessions ? sessions.map((s) => ({ ...common, ...s })) : [common])).map(withDays);
  // データ中の文字列に "\n" を入れると改行（<br>）になる。本文は br（エスケープ＋改行）、属性は esc を使う
  const nlAll = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, nl(v)]));
  const B = nlAll(site.badges);
  const L = nlAll(site.labels);
  // 日付は data.js に id（"YYYY-MM-DD"）だけを書き、表示する日付・曜日は util.js の dayInfo で作る
  const dayOf = dayInfo;
  const days = rawDays.map(dayOf);
  const dayIndex = (id) => days.findIndex((d) => d.id === id);
  // 会場は各イベントの会場フィールドから重複を除いて集め、letter 順に並べる
  const venues = [...new Map(events.map((e) => [e.letter, e])).values()].sort((x, y) => x.letter.localeCompare(y.letter));
  // カレンダーの列にする会場（cardOnly の予定は会場カードだけに出す）
  const boardAll = venues.filter((v) => !v.cardOnly);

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
    const by = new Map(boardAll.map((v) => [v.letter, v]));
    const first = pref.order.filter((l) => by.has(l));
    return [...new Set([...first, ...boardAll.map((v) => v.letter)])].map((l) => by.get(l));
  };
  const boardVenues = () => orderedVenues().filter((v) => !pref.hidden.includes(v.letter));

  const $main = document.querySelector(".main");
  const $side = $main.querySelector(".main__inner");
  const $dayNav = document.getElementById("dayNav");
  const $scroll = document.getElementById("ttScroll");
  const $tt = document.getElementById("tt");
  const $venueList = document.getElementById("venueList");
  // 2カラム（641px〜）か。幅の測定は2カラムのときだけ行う（1カラムでは要らないのに、読み込み中のレイアウトを強制するため）
  const twoCol = window.matchMedia("(min-width: 641px)");
  // 1カラム（スマホ）では入れ子スクロールをやめ、時間割（$scroll）の1本の中に会場一覧（$side）を縦に続ける。2カラムでは右列（$main 直下）へ戻す
  const syncLayout = () => {
    const target = twoCol.matches ? $main : $scroll;
    if ($side.parentElement !== target) target.append($side);
  };
  syncLayout();
  // 2カラムのタッチ：時間割（左）と会場一覧（右。2カラムでは自分の枠の中でスクロールする。style.css）を、別々の指で独立して動かせるようにする（util.js の touchPan）
  TT_UTIL.touchPan($scroll, { axis: "xy", enabled: () => twoCol.matches });
  TT_UTIL.touchPan($side, { enabled: () => twoCol.matches });
  // この表の上で始まった指だけ（ev.touches は画面全体の指。会場一覧や右の列の指を数えると、別の領域の指でピンチになってしまう）
  const mine = (ev) => [...ev.touches].filter((t) => $tt.contains(t.target));
  // 画面の高さが変わったときに時間割と持ち手の高さを合わせる処理（下の持ち手の中で入れる。resize のまとめ処理が呼ぶ。持ち手の幅の下限は splitter がかけ直す）
  let syncSplit = null;

  // 2カラム表示の持ち手：ドラッグ（ダブルクリックで初期の幅、← → キーでも動く）で時間割の幅を変え、この端末に覚える（処理は util.js の splitter。グッズ一覧と共通）。
  // 幅の下限は px で決める（2カラムは幅641px〜。横向きのスマホやiPad miniでも、時間割・会場一覧とも読める幅を残す）。
  // ドラッグ中は会場カードの中身を組み直さず、時間割だけを毎フレーム組み直す（style.css の .is-frozen）
  const $split = document.getElementById("split");
  if ($split) {
    TT_UTIL.splitter({
      $split,
      $main,
      cssVar: "--board-w",
      key: "sm27-board-w",
      def: matchMedia("(max-width: 1023px)").matches ? 60 : 50, // 狭い2カラムでは、時間割に会場が4列入るよう広めにする
      minA: 300,
      minB: 260,
      $frozen: $side,
      cards: ".venue-card",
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
    syncSplit = setAppH;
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
  // 映画館：その日に、この予定を指す（with）映画館の予定（cinema。ライブビューイング）があるか
  const hasCinema = (ev, dayId) => events.some((x) => x.cinema && x.with === ev.id && x.days.includes(dayId));

  // 列見出しの名前（shortTitle）の幅の目安（全角=1、半角=0.6）。狭い見出しで改行せず収まる文字サイズを CSS で出すのに使う
  // 文字だけ（<wbr> などのタグを除く。幅の目安と読み上げの名前に使う）
  const plain = (s) => s.replace(/<[^>]*>/g, "");
  // 列見出しの名前（中身の違う予定をまとめた列は colTitle）
  const colName = (v) => plain(v.colTitle ?? v.shortTitle);
  const nameWidth = (v) => [...colName(v)].reduce((w, c) => w + (c.charCodeAt(0) < 256 ? 0.6 : 1), 0).toFixed(1);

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
    set("siteTitle", `<span class="day-nav__brand">${br(site.name)}</span><span class="day-nav__sub">${br(site.subtitle)}</span>`);
    if (site.train.showChip === false) document.getElementById("trainChip").remove();
    else set("trainChip", TT_UTIL.trainChip(site.train));
    set("boardHint", br(site.boardHint));
    set("venuesTitle", br(site.venuesTitle));
    // 免責文の後ろに、非公式（official: false）の予定の名前（title）を並べる
    const fans = rawEvents.filter((e) => e.official === false).map((e) => `・${e.title}`);
    set("disclaimer", br([site.disclaimer, ...(fans.length ? ["", ...fans] : [])].join("<br>")));
    const $repo = document.getElementById("repoLink");
    $repo.href = site.repo.url;
    $repo.innerHTML = `${br(site.repo.label)} ↗`;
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

  // 日付のバー（スマホのとき、時間割の下端に重ねる。2カラムでは枠のサイドバーに出すので、こちらは隠す。style.css）
  function renderNav() {
    $dayNav.innerHTML = TT_UTIL.dayChips(rawDays);
  }

  function renderBoard() {
    const shown = sorting ? orderedVenues() : boardVenues();
    const off = (v) => sorting && pref.hidden.includes(v.letter);
    const visCount = shown.filter((v) => !off(v)).length;
    // 並べ替え中、見出しの真下にくっつけて出す表示・非表示のボタン（列ごとに1つ。見出しと一緒に貼り付く）
    const visBtn = (v) => `<button type="button" class="tt-vis" data-vis="${v.letter}" aria-pressed="${!off(v)}" ${!off(v) && visCount <= 1 ? "disabled" : ""}><span>${off(v) ? "表示<wbr>する" : "非表示<wbr>にする"}</span></button>
      <span class="tt-move"><button type="button" data-move="${v.letter}:-1" aria-label="${esc(colName(v))}を左へ" ${shown[0] === v ? "disabled" : ""}>← 左</button><button type="button" data-move="${v.letter}:1" aria-label="${esc(colName(v))}を右へ" ${shown.at(-1) === v ? "disabled" : ""}>右 →</button></span>`;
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

    // 列はすき間なく並べ、両端の列だけ外側の角を丸める（style.css の --rl・--rr）
    const ends = (v) => (shown[0] === v ? " is-first" : "") + (shown.at(-1) === v ? " is-last" : "");
    const heads = `<div class="tt-corner"></div>${shown
      .map(
        (v) => `<div class="tt-head-cell${off(v) ? " is-off" : ""}" data-l="${v.letter}"><div class="tt-head theme-${v.theme}">
          <span class="tt-head__letter">${v.letter}</span>
          <span class="tt-head__name" style="--nl:${nameWidth(v)}" title="${esc(v.place)}">${esc(colName(v))}</span>
          ${v.official ? "" : `<span class="tt-head__kind"><span class="tt-head__kind-text">${B.fan}</span></span>`}
        </div>${sorting ? visBtn(v) : ""}</div>`
      )
      .join("")}`;

    const sections = days
      .map((d, i) => {
        const dayEvents = events.filter((e) => e.days.includes(d.id));
        const cols = shown
          .map((v) => {
            const blocks = dayEvents
              .filter((e) => e.letter === v.letter)
              .map((e) => renderEvent(e, d.id))
              .join("");
            return `<div class="tt-col theme-${v.theme}${v.official ? "" : " tt-fan"}${i > 0 ? " tt-col--round" : ""}${ends(v)}${off(v) ? " is-off" : ""}" data-l="${v.letter}" data-day="${i}" style="grid-row:${bodyRow(i)}">${blocks}</div>`;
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
      .map((v) => `<div class="tt-col tt-ghost theme-${v.theme}${v.official ? "" : " tt-fan"} tt-col--round${ends(v)}${off(v) ? " is-off" : ""}" data-l="${v.letter}" style="grid-row:${bodyRow(n)}"></div>`)
      .join("");
    const ghost = `<div class="tt-day tt-ghost" style="grid-row:${dayRow(n)}">${dayBand(ghostDay)}</div>${axis(bodyRow(n), " tt-ghost")}${ghostCols}`;

    $tt.style.setProperty("--cols", shown.length);
    const body = `calc(${range.end - range.start} * var(--hour))`;
    $tt.style.gridTemplateRows = `var(--divider) var(--head) ${body} repeat(${n - 1}, var(--divider) ${body}) var(--ghost-band, 0px) var(--ghost, 0px)`;
    $tt.innerHTML = `${heads}${sections}${ghost}<div class="tt-day-tools"><div class="tt-tools"><span class="tt-unofficial">${br(site.subtitle)}</span>${sortBtnHtml()}${refreshBtn}</div></div>
      <div class="tt-rail" hidden><button type="button" class="tt-more" data-more></button></div><div class="tt-now" hidden></div>`;

    renderVenues();
    updateNow();
  }

  const dayBand = (d) => `<span class="tt-day__label">
      <span class="tt-day__date notranslate" translate="no">${d.label}</span>
      <span class="tt-day__week" data-wd="${d.wd}">${d.week}</span>
      <span class="tt-day__ja" data-wd="${d.wd}">（${d.weekJa}）</span>
    </span>`;

  // 右端の更新ボタン：ページと画像のキャッシュを消して読み込み直す。パッケージ版（file://）は取り直す先が無いので出さない
  const refreshBtn = TT_UTIL.file ? "" : `<button type="button" class="tt-refresh" data-refresh aria-label="キャッシュを消して更新">更新</button>`;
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

  // 更新ボタンのそばに出す吹き出し（中身は枠の ../assets/js/refresh.js が送ってくる。下の「枠とのやりとり」）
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

  function renderEvent(e, dayId) {
    // 会期の初日・最終日と映画館（ライブビューイングがある日）の枠に出すバッジ。縮小しても消さないよう、ほかのバッジ（ev__badges）とは分ける
    const edge =
      ["firstDay", "lastDay"]
        .filter((k) => e[k] === dayId)
        .map((k) => `<span class="ev__edge ev__edge--${k === "firstDay" ? "first" : "last"}">${B[k]}</span>`)
        .join("") + (hasCinema(e, dayId) ? `<span class="ev__edge ev__edge--cinema">${B.cinema}</span>` : "");
    if (e.allDay) {
      return `<button class="ev ev--allday${e.official ? "" : " ev--fan"}" data-ev="${e.id}">
        <span class="ev__inner">
          ${edge}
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
    const open = e.open ? toHour(e.open) : start;
    // 開場〜開演：公式は予定の外（上）に点線の枠（ev-open）で置き、予定の本体は開演から。非公式は予定の中の帯（ev__open）で、本体は開場から
    const top = e.official ? start : open;
    const openText = e.open ? `OPEN ${fmtTime(e, "open")}` : "";
    const openBox = e.open && e.official
      ? `<div class="ev-open${e.blockTheme ? ` theme-${e.blockTheme}` : ""}" data-ev="${e.id}" style="top:${pos(open)};height:calc(${span(open, start)} + 10px)"><span class="ev-open__label">${openText}</span></div>`
      : "";
    const openPart = e.open && !e.official
      ? `<span class="ev__open" style="height:${span(open, start)}"><span class="ev__open-text">${openText}</span></span>`
      : "";
    const waitPart = e.wait
      ? `<div class="ev-wait" data-wait="${e.id}" role="button" tabindex="0" style="top:${pos(toHour(e.wait.start))};height:calc(${span(toHour(e.wait.start), open)} + 10px)">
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
    return `${waitPart}${marks}${openBox}<button class="ev${e.official ? "" : " ev--fan"}${e.tentative === "end" ? " ev--tentative-end" : e.tentative ? " ev--tentative" : ""}${e.front ? " ev--front" : ""}${e.blockTheme ? ` theme-${e.blockTheme}` : ""}" data-ev="${e.id}"
        style="top:${pos(top)};height:${span(top, end)}">
      ${openPart}
      <span class="ev__inner">
        ${edge}
        <span class="ev__meta">
          <span class="ev__time">${e.live || e.range ? `${fmtTime(e, "start")} ▶ ${fmtTime(e, "end")}` : `START ${fmtTime(e, "start")}`}</span>
          ${e.official ? `<span class="ev__badges">${badges(e)}</span>` : ""}
        </span>
        <span class="ev__title">${e.official ? "" : `<span class="ev__fan-label">${B.fan}</span>`}${
          `<span class="ev__title-full">${br(e.title)}</span><span class="ev__title-min">${br(e.shortTitle)}</span>`
        }</span>
        ${e.sub ? `<span class="ev__sub${e.keepSub ? " ev__sub--keep" : ""}">${br(e.sub)}</span>` : ""}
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

  // 場所の行は住所（address）・場所の名前（place）・建物の中の場所（floor）の順。無い項目は飛ばす
  const placeRows = (v) => {
    const where = [v.address, v.place, v.floor].filter(Boolean).map(br).join("<br>");
    return `${where ? `<dt>${L.place}</dt><dd>${where}</dd>` : ""}
            ${v.station ? `<dt>${L.station}</dt><dd>${br(v.station)}</dd>` : ""}`;
  };

  // 連動企画（calendar.collabs）の表題とカード。カレンダーの列にはないので、会場の記号は出さない
  const collabCards = () =>
    collabs.length
      ? `<h2 class="section-title venue-list__title">${br(site.collabTitle)}</h2>${collabs
          .map((c) => {
            const e = { ...withDays(c), note: c.note ?? c.pinNote };
            return `<article class="venue-card venue-card--single theme-${e.theme}" id="venue-${e.id}">
          <h3 class="venue-card__name">${br(e.title)}<small class="venue-card__area">${br(e.place)}</small></h3>
          ${renderVenueEventBody(e, e.days, placeRows(e) + priceRow(e.price), { simple: true, go: goButtons(e) })}
        </article>`;
          })
          .join("")}`
      : "";

  function renderVenues() {
    // 連動企画は公式と非公式の間（非公式の会場がなければ最後）に置く
    const firstFan = venues.findIndex((v) => !v.official);
    const cards = venues
      .map((v, vi) => {
        // 非公式の会場が並び始める所に、非公式イベントの表題を置く
        const fanTitle = !v.official && venues[vi - 1]?.official !== false ? `<h2 class="section-title venue-list__title">${br(site.fanTitle)}</h2>` : "";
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
        const place = placeRows(v);
        // 複数公演が並ぶカード：イベント名が共通なら見出しに出し、日付が共通なら見出しの下に1行で出す（各枠はシンプルに）
        const multi = !live && !single && groups.length > 1;
        const commonTitle = multi && groups.every((g) => g.e.title === groups[0].e.title) ? groups[0].e.title : "";
        const dayText = (g) => daysText(g.days);
        // 見出しはイベント名（公演ごとに違うときは最初の予定の名前）にして、場所（place）を小さく添える
        const cardTitle = (v.cardTitle || commonTitle || groups[0].e.title).replace(/\n/g, " ");
        const commonDays = multi && groups.every((g) => dayText(g) === dayText(groups[0])) ? dayText(groups[0]) : "";
        // 会期（period）が全公演で同じなら、日付の並びの代わりに会期をカードに1回だけ出し、各枠には出さない
        const commonPeriod = multi && groups.every((g) => g.e.period && g.e.period === groups[0].e.period) ? groups[0].e.period : "";
        // 値段は「最寄り」の下に並べる。複数公演のカードでは、全公演で同じときだけカードに出す
        const commonPrice = multi && groups.every((g) => JSON.stringify(g.e.price) === JSON.stringify(groups[0].e.price)) ? groups[0].e.price : undefined;
        // note も全公演で同じならカードに1回だけ出し、各枠には出さない
        const commonNote = multi && groups.every((g) => g.e.note === groups[0].e.note) ? groups[0].e.note : "";
        // リンクも全公演で同じならカードの末尾に1回だけ出す
        const commonLinks = multi && groups.every((g) => JSON.stringify(g.e.links) === JSON.stringify(groups[0].e.links)) ? groups[0].e.links ?? [] : [];
        // 同じ日付の予定が続くときは、日付ごとの折りたたみ（初めは閉じる）に分けて日付と短い名前（shortTitle）を見出しに出し、各枠には日付を出さない（会期（period）のある予定が混じるカードは分けない）
        const byDay = groups.reduce((m, g) => m.set(dayText(g), [...(m.get(dayText(g)) ?? []), g]), new Map());
        const split = multi && !commonDays && byDay.size < groups.length && !groups.some((g) => g.e.period);
        const evList = (gs) =>
          `<ul class="vc-events">${gs.map(({ ids, days: ds, e }) => renderVenueEvent(e, ids, ds, { simple: true, commonTitle, commonDays: commonDays || split, commonPeriod, hideNote: !!commonNote, hideLinks: commonLinks.length > 0 })).join("")}</ul>`;
        const priceRows = priceRow(single ? single.e.price : commonPrice);
        const list = live
          ? renderLiveHead(groups, goButtons(v))
          : single
          ? renderVenueEventBody(single.e, single.days, place + priceRows, { simple: true, go: goButtons(v) })
          : `${commonPeriod ? `<p class="vc-live__period">${br(commonPeriod)}</p>` : commonDays ? `<p class="vc-days">${commonDays}</p>` : ""}<dl class="venue-card__info">${place}${priceRows}</dl>${noteBlocks(commonNote)}
            ${split ? [...byDay].map(([d, gs]) => `<details class="vc-day"><summary><span class="vc-ev__days">${d}</span><span class="vc-day__names">${gs.map((g) => `<span>${esc(plain(g.e.shortTitle ?? g.e.title))}</span>`).join("・<wbr>")}</span></summary>${evList(gs)}</details>`).join("") : evList(groups)}${linkButtons(commonLinks, goButtons(v))}`;
        const flatIds = single ? single.ids : live ? groups.flatMap((g) => g.ids) : null;
        return `${fanTitle}<article class="venue-card theme-${v.theme}${v.official ? "" : " venue-card--fan"}${live ? " venue-card--wide venue-card--live" : ""}${single ? " venue-card--single" : ""}" id="venue-${v.letter}"${
          flatIds ? ` data-ids="${flatIds.join(" ")}"` : ""
        }>
          <h3 class="venue-card__name"><span class="venue-card__letter">${v.letter}</span>${v.official ? "" : `${badge("fan", B.fan)} `}${v.cinema ? `${badge("cinema", B.cinema)} ` : ""}${br(cardTitle)}<small class="venue-card__area">${br(v.place)}</small></h3>
          ${list}
          ${
            live
              ? `<div class="train-live" id="train-live">
                  <div id="trainLive"></div>
                </div>`
              : ""
          }
        </article>`;
      });
    cards.splice(firstFan < 0 ? cards.length : firstFan, 0, collabCards());
    $venueList.innerHTML = cards.join("");
  }

  // 注記。改行（\n と <br>）ごとに別の段落（左線つき）に分けて描画する
  const noteBlocks = (note) =>
    String(note ?? "")
      .split(/\n|<br\s*\/?>/i)
      .filter((t) => t.trim())
      .map((t) => `<p class="vc-ev__note">${br(t)}</p>`)
      .join("");

  // リンクのボタン列（links は { label, url } の配列）。go は同じ列の先頭に並べる「グッズへ」「マップへ」（goButtons）
  const linkButtons = (links, go = "") =>
    !links.length && !go ? "" : `<div class="vc-ev__links">${go}${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${br(l.label)} ↗</a>`).join("")}</div>`;

  // 「グッズへ」「マップへ」のボタン（goods・mapPin・mapDisp。行き先のないものは出さない）。切り替えは枠（nav.js）が行うので、サイドバーのない github.io では出さない
  const canGo = document.documentElement.classList.contains("has-nav");
  const goButtons = (v) => {
    const pin = v.mapPin ?? Object.keys(v.mapDisp ?? {})[0];
    if (!canGo || !(v.goods || pin)) return "";
    return `${v.goods ? `<button type="button" data-goods="${esc(v.goods)}">${v.goods.startsWith("food-") ? L.toMenu : L.toGoods}</button>` : ""}${pin ? `<button type="button" data-pin="${esc(pin)}">${L.toMap}</button>` : ""}`;
  };
  $venueList.addEventListener("click", (ev) => {
    const b = ev.target.closest(".vc-ev__links button");
    if (b) tell("goods" in b.dataset ? { type: "goods", id: b.dataset.goods } : { type: "map", name: b.dataset.pin });
  });

  // 値段の行（price は文字列、または複数行の配列）
  const priceRow = (price) =>
    price ? `<dt>${L.price}</dt><dd>${[].concat(price).map(br).join("<br>")}</dd>` : "";

  // 雪ミク電車：運行期間・時間・注記・リンクだけを見出しの下に置く（在線予測はその下）
  function renderLiveHead(groups, go) {
    const e = groups[0].e;
    const links = e.links ?? [];
    const timeLine = groups.length > 1
      ? groups.map((g) => `${g.e.sub ? `${br(g.e.sub)} ` : ""}${hm(g.e.start)} – ${hm(g.e.end)}`).join(" ／ ")
      : `${hm(e.start)} – ${hm(e.end)}`;
    return `<p class="vc-live__period">${br(e.period)}</p>
      <p class="vc-live__time">${timeLine}</p>
      ${e.price ? `<dl class="venue-card__info vc-live__info">${priceRow(e.price)}</dl>` : ""}
      ${noteBlocks(e.note)}
      ${linkButtons(links, go)}`;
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
      (e.allDay || e.start) && [
        e.startLabel ?? (e.open ? L.startWithOpen : L.startOnly),
        e.allDay ? L.unannounced : (opts.simple && e.showEnd) || !e.end ? fmtTime(e, "start") : opts.simple && e.tentative ? `${fmtTime(e, "start")} 〜` : `${fmtTime(e, "start")} – ${fmtTime(e, "end")}`,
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
                ? `<a class="vc-image" href="${esc(asset(e.wait.source ?? e.wait.image))}" target="_blank" rel="noopener">
                    <img src="${esc(asset(e.wait.image))}" alt="${esc(e.wait.imageAlt)}"${e.wait.imageSize ? ` width="${e.wait.imageSize[0]}" height="${e.wait.imageSize[1]}"` : ""} loading="lazy" decoding="async">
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
    // period（カレンダーの日付の外まで続く会期）があれば、日付の並びの代わりに市電と同じ形で出す
    const head = e.period && !opts.commonPeriod
      ? `<p class="vc-live__period">${br(e.period)}</p>`
      : opts.simple
      ? opts.commonDays
        ? ""
        : `<div class="vc-ev__head"><span class="vc-ev__days">${daysText(ds)}</span></div>`
      : `<div class="vc-ev__head">
        <span class="vc-ev__days">${daysText(ds)}</span>
        <span class="ev__badges">${badges(e)}</span>
      </div>`;
    // 会場カードに直接載せるときの時間の行。開場と開演は1行に横並びにする
    const pair = e.open && times.length > 1;
    const timeRows = place
      ? (pair ? `<dt>${times[0][0]}</dt><dd class="vc-pair"><span class="vc-time">${times[0][1]}</span><span class="vc-pair__label">${times[1][0]}</span><span class="vc-time">${times[1][1]}</span></dd>` : "") +
        times.slice(pair ? 2 : 0).map(([k, val]) => `<dt>${k}</dt><dd${val === L.unannounced ? "" : ' class="vc-time"'}>${val}</dd>`).join("")
      : "";
    const title = opts.commonTitle ? br(e.sub ?? "") : `${br(e.title)}${e.sub ? ` <small>${br(e.sub)}</small>` : ""}`;
    return `
      ${head}
      ${
        place
          ? `<dl class="venue-card__info vc-single__info">${timeRows}${place}</dl>`
          : `<p class="vc-ev__title">${title}</p>
      <dl class="vc-ev__times">${times.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join("")}</dl>`
      }
      ${opts.hideNote ? "" : noteBlocks(e.note)}
      ${noteBlocks(e.lead)}
      ${wait}
      ${opts.hideLinks ? "" : linkButtons(links, opts.go)}`;
  }

  // 予定のタップで、下の会場カード（venue-○○）へ移動し、該当イベントを強調する
  function showEvent(id) {
    const el = $venueList.querySelector(`[data-ids~="${CSS.escape(id)}"]`);
    if (!el) return;
    window.TT_TRAIN_ENSURE?.();
    const card = el.closest(".venue-card");
    const day = el.closest(".vc-day");
    if (day) day.open = true; // 日付の折りたたみを閉じていたら開く
    const isSub = el.matches(".vc-ev") && el !== card?.querySelector(".vc-ev");
    if (isSub) el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    else card.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
    flash(el);
  }
  const flash = (el) => {
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
  };
  // 会場記号（連動企画は id）の会場カードへ移って強調する（周辺の地図のピンから。画面の切り替えと同時なので、すぐ移る）
  function showVenue(letter) {
    const el = document.getElementById(`venue-${letter}`);
    if (!el) return;
    window.TT_TRAIN_ENSURE?.();
    el.scrollIntoView({ block: "start", inline: "nearest" });
    flash(el);
  }

  function showWait(id) {
    const el = document.getElementById("wait-" + id);
    if (!el) return;
    el.open = true;
    window.TT_TRAIN_ENSURE?.();
    el.closest(".venue-card").scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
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
  let stuckDay = -1; // 会場見出しの真下まで上がった日（updateActiveChip）。描き直しで列が作り直されるので、測り直すときに忘れる
  let restCols = -1; // 右に隠れた会場の数（updateCols）。同じく測り直すときに忘れる
  const invalidate = () => {
    measured = null;
    stuckDay = -1;
    restCols = -1;
  };
  const measure = () => {
    if (measured) return measured;
    const list = axes();
    const bandH = $tt.querySelector(".tt-day").offsetHeight;
    const headH = $tt.querySelector(".tt-head-cell").offsetHeight;
    const safeT = parseFloat(getComputedStyle($tt).paddingTop) || 0;
    const cols = [...$tt.querySelectorAll(".tt-head-cell")].map((c) => ({ left: c.offsetLeft, right: c.offsetLeft + c.offsetWidth }));
    return (measured = { bands: $tt.querySelectorAll(".tt-day"), tops: list.map((a) => a.offsetTop), bandH, headH, safeT, sticky: headH + bandH + safeT, cols, view: $scroll.clientWidth });
  };

  // 右に隠れた会場の数をボタン（.tt-more）に出す。列の半分が見えていれば「見えている」とする
  function updateCols() {
    const { cols, view } = measure();
    const to = $scroll.scrollLeft + view;
    const rest = cols.filter(({ left, right }) => (left + right) / 2 > to).length;
    if (rest === restCols) return; // 変わらないときは書かない
    restCols = rest;
    const $rail = $tt.querySelector(".tt-rail");
    $rail.hidden = !rest;
    $rail.style.setProperty("--view", `${view}px`);
    const $more = $rail.querySelector(".tt-more");
    $more.textContent = rest;
    $more.setAttribute("aria-label", `右の会場を見る（あと${rest}）`);
  }
  // 右端で切れている列が左端に来るまで送る（1列が画面より広いときも進むよう、いま左端にある列は選ばない）
  function showMore() {
    const { cols, view } = measure();
    const now = $scroll.scrollLeft;
    const next = cols.find((c) => c.right > now + view + 1 && c.left - cols[0].left > now + 1) ?? cols.at(-1);
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    $scroll.scrollTo({ left: next.left - cols[0].left, behavior });
  }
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
    const { tops, sticky, safeT } = measure();
    let active = 0;
    tops.forEach((t, i) => {
      if (t - sticky <= top + 1) active = i;
    });
    // 会場見出しの真下まで上がった日の列は、上の角を四角にして見出しとつなげる（下端の判定や日付ボタンで選んだ日ではなく、実際の位置で決める）
    if (active !== stuckDay) {
      stuckDay = active;
      $tt.querySelectorAll(".tt-col.is-stuck").forEach((c) => c.classList.remove("is-stuck"));
      $tt.querySelectorAll(`.tt-col[data-day="${active}"]`).forEach((c) => c.classList.add("is-stuck"));
    }
    // 2カラム時は下端まで来ていれば最後の日（1カラム時は下に会場一覧が続くため offsetTop 判定だけで最後の日になる）
    if (twoCol.matches && $scroll.scrollTop + $scroll.clientHeight >= $scroll.scrollHeight - 2) active = tops.length - 1;
    // 1カラム時の上端ぼかし（html.is-scrolled）は、時間割が上へ抜けて会場一覧がステータスバー裏に入ったときだけ付ける（日付帯にぼかしを重ねない）
    if (!twoCol.matches) document.documentElement.classList.toggle("is-scrolled", top >= $tt.offsetHeight - safeT);
    if (pinnedDay != null) active = pinnedDay; // 日付ボタンで移動中は、着いてからではなく押した時点から日付バーを動かす
    setLabelDay(active);
    if (active !== shownChip) {
      shownChip = active;
      $dayNav.querySelectorAll(".day-chip").forEach((c, i) => c.classList.toggle("is-active", i === active));
      setDayIndex(active);
      tell({ type: "day", index: active }); // 2カラムのサイドバーの日付のバー（枠の nav.js）も合わせる
    }
    paintLabels();
    updateCols();
  }

  // 日付ボタン（このページの日付のバー・枠のサイドバー）で、その日へ移る
  function goDay(id) {
    if (dayIndex(id) < 0) return;
    pinnedDay = dayIndex(id);
    scrollToDay(id);
    updateActiveChip();
  }
  $dayNav.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-day]");
    if (btn) goDay(btn.dataset.day);
  });
  // 日付のボタンをガラスのバーにする（「市電いまどこ」はその外の独立したボタン）。
  // 板は今見ている日（.is-active）に置き、離した日付ボタンは押したのと同じ扱いにする
  let setDayIndex = () => {};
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
    if (ev.target.closest("[data-refresh]")) return tell({ type: "refresh" }); // 更新は枠（../assets/js/refresh.js）が行う
    if (ev.target.closest("[data-sort]")) return toggleSort();
    if (ev.target.closest("[data-more]")) return showMore();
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

  // 会場一覧を見ている間は時間割向けのヒント（.board__hint）だけ隠す（日付バーは常時表示し、押せば該当日の時間割へ戻れる）
  const $board = document.querySelector(".board");
  new IntersectionObserver(
    ([entry]) => $board.classList.toggle("is-venues", !twoCol.matches && !entry.isIntersecting),
    { root: $scroll, threshold: 0.05 }
  ).observe($tt);
  document.getElementById("trainChip")?.addEventListener("click", (ev) => {
    ev.preventDefault();
    window.TT_TRAIN_ENSURE?.();
    document.getElementById("train-live")?.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
  });
  twoCol.addEventListener("change", () => {
    syncLayout();
    if (twoCol.matches) {
      $board.classList.remove("is-venues");
      document.documentElement.classList.toggle("is-scrolled", scrollY >= 1);
    }
    invalidate();
    fitTail();
    updateActiveChip();
  });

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
  // 2カラム時は最後の日の先頭を上端に出せるだけ次の日（ghost）で下を埋める。1カラム時は直下に会場一覧が続くため埋め草は置かない
  const fitTail = () => {
    if (!twoCol.matches) {
      $tt.classList.add("no-ghost");
      $tt.style.setProperty("--ghost-band", "0px");
      $tt.style.setProperty("--ghost", "0px");
      $tt.style.paddingBottom = "12px";
      return;
    }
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
    updateCols();
  };

  // 予定カードの内容（OPEN 帯＋文字）が高さに収まらないとき、バッジ→サブタイトル→時刻→OPEN の文字の順に隠し、最後はタイトルだけにする。
  // それでも収まらなければ、短いタイトル（shortTitle）に差し替える（非公式のラベルは常に出す）。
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
        const lift = parseFloat(getComputedStyle(it.inner).marginTop); // 「映画館でも」を上の枠へ出しているときは負の値
        if (openH + lift + it.inner.offsetHeight > it.ev.clientHeight - (level < it.prev ? SLACK : 0)) return true;
        it.level = level;
        return false;
      });
    }
    pending.forEach((it) => {
      apply(it, HIDE.length, it.tiny);
      it.level = HIDE.length;
    });
    // 公式の開場〜開演の枠（予定の外の .ev-open）の文字は、予定の時刻まで隠れたとき・枠に入りきらないときに隠す（先にまとめて測ってから書く）
    const opens = items.filter((it) => it.ev.previousElementSibling?.classList.contains("ev-open")).map((it) => {
      const $box = it.ev.previousElementSibling;
      const $label = $box.firstElementChild;
      const tight = $box.clientHeight - 10 < $label.offsetHeight * 1.6 || $label.offsetWidth > $box.clientWidth - 6; // 10 は予定の裏に入る分
      return { $box, hide: it.level >= 3 || tight };
    });
    opens.forEach(({ $box, hide }) => $box.classList.toggle("ev-open--notext", hide));
    items.forEach((it) => (it.ev.dataset.fit = it.level));
  };

  // 拡大率 ky（縦）/ kx（横）を、開始時の大きさ base に掛けて適用。
  // 開始時に from（画面の座標）の下にあった内容が、anchor の位置に来るようにスクロール位置を補正する（ピンチは指の中点についてくる）
  function applyZoom(base, kx, ky, anchor, from = anchor, live = false) {
    const rect = base.rect ?? $scroll.getBoundingClientRect();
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
    rect: $scroll.getBoundingClientRect(),
  });

  // タッチのピンチ（ピンチ中はレイアウトを組み直さず $tt の transform のみでGPU拡大縮小し、
  // 日付帯・会場見出し・時刻軸・カード内文字は逆変換で位置と縦横比を保ち、指を離したときに正確なレイアウトとスクロールへ確定する）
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
  const paintPinch = () => {
    if (!pinch) return;
    pinch.raf = 0;
    const { base, from, last, kx, ky, fixed, otherDays, heads, headTexts, axesList, axisNums, unscale } = pinch;
    const ox = base.left + from.x - base.rect.left;
    const oy = base.top + from.y - base.rect.top;
    const nx = base.left + last.x - base.rect.left;
    const ny = base.top + last.y - base.rect.top;
    const tx = nx - ox * kx;
    const ty = ny - oy * ky;
    const invX = 1 / kx;
    const invY = 1 / ky;
    $tt.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${kx}, ${ky})`;
    for (const f of fixed) f.el.style.transform = `translate3d(${(f.x - tx) * invX - f.x}px, ${(f.y - ty) * invY - f.y}px, 0) scale(${invX}, ${invY})`;
    for (const d of otherDays) d.el.style.transform = `translate3d(${(d.x - tx) * invX - d.x}px, 0, 0) scale(${invX}, ${invY})`;
    for (const h of heads) h.el.style.transform = `translate3d(0, ${(h.y - ty) * invY - h.y}px, 0) scale(1, ${invY})`;
    const sxHead = kx === 1 ? "" : `scaleX(${invX})`;
    if (sxHead !== pinch.lastSxHead) {
      pinch.lastSxHead = sxHead;
      for (const el of headTexts) el.style.transform = sxHead;
    }
    for (const a of axesList) a.el.style.transform = `translate3d(${(a.x - tx) * invX - a.x}px, 0, 0) scale(${invX}, 1)`;
    const syAxis = ky === 1 ? "" : `scaleY(${invY})`;
    if (syAxis !== pinch.lastSyAxis) {
      pinch.lastSyAxis = syAxis;
      for (const el of axisNums) el.style.transform = syAxis;
    }
    // 予定の文字は、指を離したあとの sticky と同じ位置に置く：予定の先頭。ただし見出しの下（stick）より上には行かず、予定の下端（bottom）からも出ない
    for (const u of unscale) {
      const y = Math.max(u.natural * ky + ty, Math.min(u.stick, u.bottom * ky + ty - u.h));
      u.el.style.transform = `translate3d(0, ${(y - ty) * invY - u.y}px, 0) scale(${invX}, ${invY})`;
    }
  };
  $scroll.addEventListener(
    "touchstart",
    (ev) => {
      if (mine(ev).length !== 2) return;
      const s = spread(mine(ev));
      const base = zoomBase();
      const ttRect = $tt.getBoundingClientRect();
      const localOf = (el) => {
        const r = el.getBoundingClientRect();
        return { el, x: r.left - ttRect.left, y: r.top - ttRect.top, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
      };
      // 画面に見えている最小限の要素だけ逆変換＋独立コンポジタレイヤー化し、親レイヤー（.tt）の再ペイント・再ラスタライズを防ぐ
      const vTop = base.rect.top - 80;
      const vBot = base.rect.bottom + 80;
      const vLeft = base.rect.left - 80;
      const vRight = base.rect.right + 80;
      const inViewY = (r) => r.bottom >= vTop && r.top <= vBot;
      const inView = (r) => inViewY(r) && r.right >= vLeft && r.left <= vRight;
      const dayEls = [...$tt.querySelectorAll(".tt-day")];
      const fixedSet = new Set([
        ...$tt.querySelectorAll(".tt-day-tools, .tt-day--top, .tt-rail:not([hidden])"),
        ...(dayEls[shownChip] ? [dayEls[shownChip]] : []),
      ]);
      const fixed = [...fixedSet].map(localOf);
      const otherDays = dayEls.filter((el) => !fixedSet.has(el)).map(localOf).filter(inViewY);
      const heads = [...$tt.querySelectorAll(".tt-head-cell")].map(localOf).filter((h) => h.right >= vLeft && h.left <= vRight);
      const headTexts = heads.flatMap((h) => [...h.el.querySelectorAll(".tt-head__letter, .tt-head__name, .tt-head__kind-text")]);
      const axesList = [...$tt.querySelectorAll(".tt-axis")].map(localOf).filter(inViewY);
      const axisNums = axesList.flatMap((a) => [...a.el.querySelectorAll(".tt-axis__h")]).filter((el) => inViewY(el.getBoundingClientRect()));
      // 予定の文字。natural＝貼り付いていないときの上端（OPEN の帯の下。帯が背景に回っているときは予定の上端）、stick＝見出しの下に貼り付く位置（どれも表の中の座標）
      const unscale = [...$tt.querySelectorAll(".ev__inner")]
        .map(localOf)
        .filter(inView)
        .map((u) => {
          const $ev = u.el.parentElement;
          const r = $ev.getBoundingClientRect();
          const $open = $ev.querySelector(".ev__open");
          const openH = $open && !$ev.classList.contains("ev--noopentext") ? $open.offsetHeight : 0;
          const css = getComputedStyle(u.el);
          return {
            el: u.el,
            y: u.y,
            h: u.bottom - u.top,
            natural: r.top - ttRect.top + $ev.clientTop + openH + parseFloat(css.marginTop),
            bottom: r.bottom - ttRect.top - $ev.clientTop,
            stick: base.rect.top - ttRect.top + parseFloat(css.top),
          };
        });
      // 毎フレーム transform を書く要素すべてに will-change: transform を付け、親 .tt の Paint を起こさない
      const layers = [...fixed.map((f) => f.el), ...otherDays.map((d) => d.el), ...heads.map((h) => h.el), ...headTexts, ...axesList.map((a) => a.el), ...axisNums, ...unscale.map((u) => u.el)];
      for (const el of layers) el.style.willChange = "transform";
      const cols = $tt.querySelectorAll(".tt-head-cell").length || 1;
      // 1fr で画面幅いっぱいに広がっている列はそれ以上縮まないため、下限を実幅に合わせて離したときの跳ね返りを防ぐ
      const minCol = Math.max(ZOOM.col[0], Math.min(base.col, (base.rect.width - base.colLeft) / cols));
      pinch = { prev: s, from: s, last: s, base, minCol, lx: 0, ly: 0, kx: 1, ky: 1, raf: 0, fixed, otherDays, heads, headTexts, axesList, axisNums, unscale, layers, lastSxHead: "", lastSyAxis: "" };
      $tt.classList.add("is-pinching");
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
        const [xlo, xhi] = logRange(pinch.base.col, [pinch.minCol, ZOOM.col[1]]);
        const [ylo, yhi] = logRange(pinch.base.hour, ZOOM.hour);
        // 上限・下限に当たった分は溜めない（戻すとすぐ動き出す）
        pinch.lx = Math.min(xhi, Math.max(xlo, pinch.lx + dl * wx));
        pinch.ly = Math.min(yhi, Math.max(ylo, pinch.ly + dl * wy));
        pinch.prev = now;
      } else if (now.d >= 20) pinch.prev = now;
      pinch.kx = Math.exp(pinch.lx);
      pinch.ky = Math.exp(pinch.ly);
      pinch.last = now;
      if (!pinch.raf) pinch.raf = requestAnimationFrame(paintPinch);
    },
    { passive: false }
  );
  const endPinch = (ev) => {
    if (!pinch || mine(ev).length >= 2) return;
    cancelAnimationFrame(pinch.raf);
    const p = pinch;
    pinch = null;
    for (const el of p.layers) {
      el.style.transform = "";
      el.style.willChange = "";
    }
    $tt.style.transform = "";
    $tt.classList.remove("is-pinching");
    applyZoom(p.base, p.kx, p.ky, p.last, p.from, true);
    requestAnimationFrame(() => {
      fitEvents(); // ピンチの途中で省いた、予定カードの収まりを測る（確定フレームを描いた後に）
      updateActiveChip();
    });
  };
  $scroll.addEventListener("touchend", endPinch);
  $scroll.addEventListener("touchcancel", endPinch);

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
      updateCols();
    });
  });
  document.getElementById("split")?.addEventListener("resized", () => {
    invalidate(); // 列の幅が変わったので測り直す
    fitEvents();
    updateActiveChip();
  });
  // Webフォント読み込みで文字の大きさが変わるため（フォントの CSS は後から非同期で読み込むので、読み込み完了のたびに測り直す）
  const refit = () => {
    invalidate();
    fitEvents();
  };
  document.fonts?.ready.then(refit);
  document.fonts?.addEventListener?.("loadingdone", refit);

  // URL の #日付、イベント当日なら現在時刻付近、それ以外（開催前など）は defaultDay を初期表示
  const hashId = location.hash.slice(1);
  const { dateId, min } = nowJST();
  if (dayIndex(hashId) >= 0) scrollToDay(hashId, null, "instant");
  else if (dayIndex(dateId) >= 0) scrollToDay(dateId, Math.max(range.start, min / 60 - 1), "instant");
  else if (dayIndex(defaultDay) >= 0) scrollToDay(defaultDay, null, "instant");
  setDayIndex = TT_UTIL.glassBar($dayNav, ".day-chip", (el) => el.click());
  updateActiveChip();
  setDayIndex(shownChip);
  document.documentElement.classList.add("is-ready");
  if (hashId.startsWith("venue-")) showVenue(hashId.slice(6)); // マップのページを直接開いていたとき（map.js の toCalendar）

  setInterval(updateNow, 60 * 1000);

  // ---------- 枠とのやりとり（sm27: "calendar"。相手は ../assets/js/nav.js と refresh.js） ----------
  // こちら → 枠：{ type: "ready", day }（読み込み終わりと、枠の hello への返事。day は今の日）・{ type: "day", index }（今の日が変わった）・{ type: "refresh" }（更新ボタン）・
  //              { type: "goods", id }・{ type: "map", name }（会場カードの「グッズへ」「マップへ」）
  // 枠 → こちら：{ type: "day", id }（サイドバーの日付ボタン）・{ type: "train" }（サイドバーの「市電いまどこ」）・{ type: "venue", letter }（周辺の地図のピンの「カレンダーへ」）・
  //              { type: "toast", msg, ms, sub }（更新の吹き出し）・{ type: "refreshing", on }（更新中の見た目）
  window.addEventListener("message", (ev) => {
    const m = ev.data;
    if (!TT_UTIL.sameOrigin(ev) || ev.source !== parent || m?.sm27 !== TALK) return;
    switch (m.type) {
      case "hello": // 枠が聞き始めた（下の ready を枠が聞く前に送っていたときのため）
        tell({ type: "ready", day: shownChip });
        break;
      case "day":
        goDay(m.id);
        break;
      case "venue":
        showVenue(m.letter);
        break;
      case "train": {
        // このページの「市電いまどこ」（#train-live へのリンク）と同じ所へ移る
        window.TT_TRAIN_ENSURE?.();
        document.getElementById("train-live")?.scrollIntoView({ block: "start" });
        break;
      }
      case "toast":
        toast(m.msg, m.ms, m.sub);
        break;
      case "refreshing":
        document.body.classList.toggle("is-refreshing", !!m.on);
        break;
    }
  });
  tell({ type: "ready", day: shownChip });
})();
