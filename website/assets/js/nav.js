// アプリの枠（index.html）：サイドバー（スマホは画面の下のバー）で、カレンダー・マップ・グッズ・運行情報を切り替える（config.js の nav）。
// どれも別のページで、iframe で出す。カレンダー（calendar/）は index.html が最初に作る iframe（.app-home）で、いつも一番下にある。
// ほかは要るときに作る iframe（.app-view）をカレンダーの上に重ねる（戻ったときにカレンダーのスクロール位置・拡大率がそのまま）。
// URL は ?view=○○ にして（history.pushState）、戻るボタンでカレンダーに戻れるようにする。
// サイドバーは新しいドメインと手元とパッケージ版（file://）だけで出す。github.io（precache.js の SM27_SITE が "pages"）ではバーを出さず、カレンダーだけにする（html に .has-nav が付かない）。
// 日付のバーは、2カラム（641px〜）ではここ（サイドバー）に出し、スマホではカレンダーの中に出す（nav.css・app.css）。
// カレンダーとは postMessage（sm27: "calendar"）でやりとりする（下の SM27_HOME。中身は calendar/app.js の「枠とのやりとり」）
(() => {
  const nav = window.TT_DATA.nav ?? {};
  // 公開先が分からないとき（更新の途中で、古い precache.js と組み合わさったときなど）も出さない
  const enabled = ["app", "dev", "file"].includes(self.SM27_SITE);
  const { esc, glassBar, msgOrigin, pageUrl } = window.TT_UTIL;
  // パッケージ版（file://）では、外部のページ（運行情報）は出さない
  const isExtUrl = (url) => Boolean(url && /^https?:/.test(url));
  const items = enabled ? nav.items.filter((it) => !(TT_UTIL.file && isExtUrl(it.url))) : [];
  const home = items[0] ?? { id: "calendar" };
  const $home = document.querySelector(".app-home");

  // ---------- カレンダーとのやりとり ----------
  // send：カレンダーへ送る（読み込み終わり（ready）の前は溜めておき、届いたら渡す）。on(type, fn)：カレンダーから届いたときの処理
  const TALK = "calendar"; // calendar/app.js と合わせる
  let homeReady = false;
  const homeWaiting = [];
  const handlers = {};
  window.SM27_HOME = {
    send: (msg) => {
      if (homeReady) $home.contentWindow?.postMessage({ sm27: TALK, ...msg }, msgOrigin);
      else homeWaiting.push(msg);
    },
    on: (type, fn) => (handlers[type] = fn),
  };
  window.addEventListener("message", (ev) => {
    const m = ev.data;
    if (!TT_UTIL.sameOrigin(ev) || m?.sm27 !== TALK || ev.source !== $home.contentWindow) return;
    if (m.type === "ready") {
      homeReady = true;
      homeWaiting.splice(0).forEach((x) => SM27_HOME.send(x));
      // キーボード（↓・PageDown など）でカレンダーをすぐスクロールできるよう、どこも選ばれていなければカレンダーを選んでおく
      if (document.activeElement === document.body && !$home.inert) $home.contentWindow?.focus();
    }
    handlers[m.type]?.(m);
  });
  // カレンダーは index.html がこのファイルより先に作るので、こちらが聞き始める前に ready を送り終えていることがある。
  // 聞き始めたら一度呼びかけ（hello）、ready を送り直してもらう（まだ読み込み中なら届かないが、そのときは読み込み終わりに ready が来る）
  $home.contentWindow?.postMessage({ sm27: TALK, type: "hello" }, msgOrigin);

  if (!enabled) return;

  // 線で描くアイコン（24×24。色は文字色）
  const ICONS = {
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4zM9 4v14M15 6v14"/>',
    bag: '<path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 13.5h.01M15 13.5h.01M8 21l2-4M16 21l-2-4"/>',
  };

  document.documentElement.classList.add("has-nav");
  const $nav = document.createElement("nav");
  $nav.className = "app-nav";
  $nav.setAttribute("aria-label", nav.label);
  // 新しいタブで開いたとき（中クリックなど）もその表示になるよう、リンクにしておく
  // 切り替えボタンは .app-nav__views に、日付のバーは .day-nav にまとめる（2カラムでは、日付のバーを切り替えボタンの下（縦のバー）・左（下の帯）に置く。app.css）
  const site = window.TT_DATA.site;
  // グッズガチャのボタンは、公開前の確認用に ?gachapreview を付けて開いたときだけ出す（形は「市電いまどこ」と同じ）
  const gachaPreview = new URLSearchParams(location.search).has("gachapreview");
  $nav.innerHTML = `<div class="app-nav__views">${items
    .map(
      (it) => `<a class="app-nav__item" draggable="false" href="${it === home ? (TT_UTIL.file ? "index.html" : "./") : `?view=${esc(it.id)}`}" data-view="${esc(it.id)}">
        <svg class="app-nav__icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[it.icon] ?? ""}</svg><span class="app-nav__label">${esc(it.label)}</span>
      </a>`
    )
    .join("")}</div>
    <div class="day-nav" role="group" aria-label="日付へ移動">
      <span id="dayNav" style="display:contents">${TT_UTIL.dayChips(window.TT_YEAR.calendar.days)}</span>
      ${site.train.showChip === false ? "" : `<a class="day-chip day-chip--train" href="#train-live" data-train>${TT_UTIL.trainChip(site.train)}</a>`}
      ${gachaPreview ? `<button type="button" class="day-chip day-chip--train" data-gacha><span class="day-chip__label">グッズ<br>ガチャ</span></button>` : ""}
    </div>`;
  document.body.append($nav);

  // 切り替え先の枠（iframe）。最初に要るときに作り、以降は閉じても残す（中のスクロール位置などを保つ）。
  // 隠している間も display: none にはしない（大きさ0で読み込むと、マップの初期の拡大率などが狂うため。app.css の .app-view）
  const views = new Map();
  // 手元で開いたときは localUrl（config.js）を開く。LiveServer はリポジトリのフォルダごと配信するので、手元の hokkaido_delay/ が見える
  // tailscale（*.ts.net）で手元のサーバーを端末から開いたときも手元とみなす
  const local = ["localhost", "127.0.0.1"].includes(location.hostname) || location.hostname.endsWith(".ts.net");
  // pass（config.js）の名前の引数は、開いたときの URL から表示のページへ渡す（ほしいものリストのリンク ?view=goods&wish=… など）。
  // 渡した wish は URL から消す（読み込みは表示のページが行い、戻る・共有で何度も読み込まないように）
  const startParams = new URLSearchParams(location.search);
  const srcOf = (it) => {
    const u = pageUrl((local && it.localUrl) || it.url);
    for (const k of it.pass ?? []) if (startParams.has(k)) u.searchParams.set(k, startParams.get(k));
    if ((it.pass ?? []).includes("wish") && startParams.has("wish")) {
      startParams.delete("wish");
      const now = new URL(location.href);
      now.searchParams.delete("wish");
      history.replaceState(history.state, "", now);
    }
    return u.href;
  };
  // 外部URLのページ（運行情報など）は、iframe 内で env(safe-area-inset-bottom) が 0 になり親の --nav-h も読めないため、
  // スマホで下のバーに重なる高さを postMessage で伝える（向こうが受け取らなくても無害）。
  // パッケージ版（file://）では、中のページ（カレンダー・マップ・グッズ）もこちらを読めないので、安全な余白（--safe-*）もつけて送る（embed.js が受け取る）
  const extFrames = []; // [iframe, 宛先, 安全な余白も送るか]
  let padProbe;
  const sendInset = (f, origin, withSafe) => {
    const cs = getComputedStyle(document.documentElement);
    const navH = cs.getPropertyValue("--nav-w").trim() === "0px" ? Math.round(Math.max(0, f.getBoundingClientRect().bottom - $nav.getBoundingClientRect().top)) : 0;
    const r = f.getBoundingClientRect();
    const safe = withSafe ? { ...Object.fromEntries(["--safe-t", "--safe-r", "--safe-b", "--safe-l"].map((k) => [k, cs.getPropertyValue(k)])), "--frame-x": `${Math.round(r.left)}px`, "--frame-y": `${Math.round(r.top)}px` } : undefined;
    const theme = window.SM27_THEME?.get?.();
    // 枠（.app-view）の中での iframe のずれ。向こうが背景のぼかしを枠の背景（app.css）にそろえるのに使う
    const p = f.parentElement.getBoundingClientRect();
    const frame = { t: Math.round(r.top - p.top), r: Math.round(p.right - r.right), l: Math.round(r.left - p.left) };
    // 2カラム以上の上の隙間（base.css の --pad-t。縦バー・カレンダーの上端）。向こうが上端をそろえるのに使う
    if (!padProbe) document.body.append(padProbe = Object.assign(document.createElement("div"), { className: "app-pad-probe" }));
    const padT = Math.round(padProbe.getBoundingClientRect().height);
    f.contentWindow?.postMessage({ sm27: "embed", navH, safe, theme, frame, padT }, origin);
  };
  const watchInset = (f, origin, withSafe) => {
    extFrames.push([f, origin, withSafe]);
    sendInset(f, origin, withSafe);
    f.addEventListener("load", () => sendInset(f, origin, withSafe));
  };
  const syncExt = () => extFrames.forEach((x) => sendInset(...x));
  window.addEventListener("resize", syncExt);
  window.addEventListener("sm27-theme", syncExt);
  if (TT_UTIL.file) watchInset($home, msgOrigin, true);
  // Android のアプリ内ブラウザ（WebView。X など）は、下に重ねた自分の UI（投稿のシートなど）を上げ下げしても、ページの高さを変えず resize も来ない。
  // 下に付けたもの（bottom: 0 の .app-nav）だけが上にずれ、上下いっぱいの iframe（カレンダー・マップ・運行情報）の中は気づけない。
  // そこで下のバーの実際の下端を測り、ずれた分（--view-b）だけ iframe の下を縮める（app.css）。イベントが来ないので、見えている間は測り続ける
  if (/; wv\)/.test(navigator.userAgent)) {
    let viewB = 0;
    const measure = () => {
      if (document.hidden) return;
      const bottomBar = getComputedStyle(document.documentElement).getPropertyValue("--nav-w").trim() === "0px"; // 下に横のバーがあるとき（縦のバーは上に付く）
      const b = bottomBar ? Math.round(innerHeight - $nav.getBoundingClientRect().bottom) : 0;
      const next = b >= 2 ? b : 0;
      if (next === viewB) return;
      viewB = next;
      document.documentElement.style.setProperty("--view-b", `${viewB}px`);
      syncExt();
    };
    setInterval(measure, 300);
  }
  // 外部URLのページ（運行情報など）は、オフラインだと向こうを読めず、ブラウザの「開けない」の絵が枠に出てしまうので、
  // オフラインのときは iframe を入れず「オフラインのため…」と出す（OpenStreetMap の地図と同じ。map/map.js の fillOsm）。
  // オンラインに戻ったら、次に表示するときに iframe を入れる（online の時点で残っている枠も入れる）
  const extOf = new Map(); // 外部URLの枠 → { label, src, origin }
  const fillExt = ($v) => {
    const e = extOf.get($v);
    if (!e || $v.querySelector("iframe")) return;
    if (!navigator.onLine) {
      $v.innerHTML = `<p class="app-view__off">オフラインのため、${esc(e.label)}は表示できません。</p>`;
      return;
    }
    // clipboard-write：運行情報の「AIに聞く」で質問文をコピーするため（別オリジンの iframe は許可がないと書き込めない）
    $v.innerHTML = `<iframe class="app-view__frame" allow="geolocation; clipboard-write" src="${esc(e.src)}" title="${esc(e.label)}"></iframe>`;
    watchInset($v.firstElementChild, e.origin, false);
  };
  window.addEventListener("online", () => views.forEach(($v) => fillExt($v)));
  // url の無い項目（カレンダー以外。いまは無い）は、iframe を入れず背景だけの枠にする（config.js の nav）
  const viewFor = (it) => {
    if (!it || it === home) return null;
    let $v = views.get(it.id);
    if ($v) {
      fillExt($v);
      return $v;
    }
    $v = document.createElement("div");
    // 外部URLのページ（運行情報など、embed.js を読まないページ）は、親の枠側で画面の端の安全な余白（パンチホール等）を空ける
    const isExt = isExtUrl(it.url);
    $v.className = `app-view${isExt ? " app-view--ext" : ""}${it.underBar ? " app-view--under" : ""}`;
    if (it.url) {
      const src = srcOf(it);
      if (isExt) extOf.set($v, { label: it.label, src, origin: new URL(src).origin });
      else {
        $v.innerHTML = `<iframe class="app-view__frame" allow="geolocation" src="${esc(src)}" title="${esc(it.label)}"></iframe>`;
        if (TT_UTIL.file) watchInset($v.firstElementChild, msgOrigin, true);
      }
    }
    $nav.before($v);
    views.set(it.id, $v);
    fillExt($v);
    return $v;
  };
  const itemOf = (el) => items.find((x) => x.id === el?.closest?.("[data-view]")?.dataset.view);

  const baseTitle = document.title;
  let current = null;
  const show = (id, push) => {
    const it = items.find((x) => x.id === id) ?? home;
    if (it.id === current) return;
    // 表示どうし（マップ→運行情報など）の切り替えでは、前の表示を下に残したまま次をフェードインする
    // （両方を同時にフェードすると、途中で裏のカレンダーが透けて見えるため。app.css の .is-behind）
    const $prev = views.get(current);
    current = it.id;
    const isView = it !== home; // カレンダー以外（iframe の表示と、中身の無い表示）
    viewFor(it);
    syncExt();
    views.forEach(($v, vid) => {
      $v.classList.toggle("is-open", vid === it.id);
      $v.classList.toggle("is-behind", isView && $v === $prev);
    });
    // 裏のカレンダーは、Tab で移ったり読み上げたりしないようにする
    $home.inert = isView;
    $nav.querySelectorAll("[data-view]").forEach((a) => {
      if (a.dataset.view === it.id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    setViewIndex(items.indexOf(it));
    document.title = isView ? `${it.label}｜${baseTitle}` : baseTitle;
    if (!push) return;
    // #日付 はそのまま残す
    const url = new URL(location.href);
    if (isView) url.searchParams.set("view", it.id);
    else url.searchParams.delete("view");
    history.pushState(null, "", url);
  };
  const setViewIndex = glassBar(
    $nav.querySelector(".app-nav__views"),
    "[data-view]",
    (a) => show(a.dataset.view, true),
    (a) => viewFor(itemOf(a)) // 指が乗った時点で読み込み始める
  );
  const fromUrl = () => show(new URLSearchParams(location.search).get("view"), false);
  fromUrl();
  window.addEventListener("popstate", fromUrl);

  $nav.querySelector(".app-nav__views").addEventListener("click", (ev) => {
    const a = ev.target.closest("[data-view]");
    if (!a || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    show(a.dataset.view, true);
  });

  // ---------- 日付のバー（2カラムのとき） ----------
  // 押したら（マップなどを出しているときはカレンダーに戻して）、カレンダーにその日・市電の欄へ移ってもらう。
  // 板は、カレンダーが知らせてくる今見ている日（{ type: "day", index }）に置く。離した日付ボタンは押したのと同じ扱いにする
  const $days = document.getElementById("dayNav");
  const setDayIndex = glassBar($days, ".day-chip", (el) => el.click());
  const markDay = (i) => {
    if (!(i >= 0)) return;
    $days.querySelectorAll(".day-chip").forEach((c, k) => c.classList.toggle("is-active", k === i));
    setDayIndex(i);
  };
  markDay(0);
  SM27_HOME.on("ready", (m) => markDay(m.day));
  SM27_HOME.on("day", (m) => markDay(m.index));
  $nav.querySelector(".day-nav").addEventListener("click", (ev) => {
    const day = ev.target.closest("[data-day]");
    const train = ev.target.closest("[data-train]");
    if (!day && !train) return;
    if (train && (ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey)) return; // 新しいタブで開く操作は、ふつうのリンクのまま
    ev.preventDefault();
    if (current !== home.id) show(home.id, true);
    SM27_HOME.send(day ? { type: "day", id: day.dataset.day } : { type: "train" });
  });

  // グッズガチャ（goods/gacha/）：透明な iframe を、いまの表示とサイドバーの前面に重ねる。
  // 「閉じる」・Esc の知らせ（{ sm27: "gacha", type: "close" }）で外す（3Dを残さないよう、隠さずに捨てる）
  const $gachaBtn = $nav.querySelector("[data-gacha]");
  let $gacha = null;
  let gachaFrom = null; // 閉じたときにフォーカスを戻す所（押したボタン・グッズの iframe）
  const openGacha = () => {
    if ($gacha) return;
    gachaFrom = document.activeElement;
    $gacha = document.createElement("iframe");
    $gacha.className = "app-gacha";
    $gacha.title = "グッズガチャ";
    $gacha.src = pageUrl("goods/gacha/?embed=1");
    $gacha.onload = () => $gacha?.contentWindow.focus();
    document.body.append($gacha);
  };
  $gachaBtn?.addEventListener("click", openGacha);
  window.addEventListener("message", (ev) => {
    if (!TT_UTIL.sameOrigin(ev) || ev.data?.sm27 !== "gacha") return;
    if (ev.data.type === "open") return openGacha(); // グッズのフッターのリンク（goods/goods.js）
    if (!$gacha || ev.source !== $gacha.contentWindow || ev.data.type !== "close") return;
    $gacha.remove();
    $gacha = null;
    gachaFrom?.focus();
  });

  // マップ（id: map。map/）とグッズ（id: goods。goods/）は別のページで、別の iframe。
  // マップのブースを押す→グッズのそのカードへ、カードの番号を押す→マップでそのブースを示す、しぼり込みの結果をマップで濃く出す、を、ここで切り替えと取り次ぎをする
  // （メッセージの中身は goods/goods.js の「ページどうしのやりとり」）。相手がまだ読み込み中なら、読み込み終わり（ready）に渡す
  {
    const TALK = "booth"; // goods/goods.js・map/map.js と合わせる（グッズとマップのやりとりの名前）
    const PARTS = ["map", "goods"];
    const frameOf = (id) => views.get(id)?.querySelector("iframe");
    const ready = new Set();
    const waiting = { map: [], goods: [] }; // 読み込み前の相手に渡すもの
    let lastHits = null; // グッズのしぼり込みの結果（マップが後から読み込まれても渡せるよう、最後のものを持つ）
    const send = (id, msg) => {
      if (ready.has(id)) frameOf(id)?.contentWindow?.postMessage({ sm27: TALK, ...msg }, msgOrigin);
      else waiting[id]?.push(msg);
    };
    const go = (id, msg) => {
      if (!items.some((x) => x.id === id)) return;
      show(id, true);
      send(id, msg);
    };
    // カレンダーの会場カードの「グッズへ」「マップへ」：切り替えて、そのカード・ピンへ
    SM27_HOME.on("goods", (m) => go("goods", { type: "card", id: m.id }));
    SM27_HOME.on("map", (m) => go("map", { type: "pin", name: m.name }));
    window.addEventListener("message", (ev) => {
      const m = ev.data;
      if (!TT_UTIL.sameOrigin(ev) || m?.sm27 !== TALK) return;
      const from = PARTS.find((id) => frameOf(id)?.contentWindow === ev.source);
      if (!from) return;
      switch (m.type) {
        case "ready": {
          ready.add(from);
          const msgs = waiting[from].splice(0);
          if (from === "map" && lastHits) send("map", lastHits);
          msgs.forEach((x) => send(from, x));
          break;
        }
        case "map": // グッズ → マップ：切り替えて、そのブースを示す
          go("map", { type: "pick", id: m.id, show: true });
          break;
        case "booth": // マップ → グッズ：切り替えて、そのカードへ
          go("goods", { type: "card", id: m.id });
          break;
        case "calendar": // マップ（周辺の地図のピン） → カレンダー：切り替えて、その会場カードへ
          show(home.id, true);
          SM27_HOME.send({ type: "venue", letter: m.letter });
          break;
        case "select": // グッズでカードを開いた：切り替えず、マップでそのブースを選んでおく
          send("map", { type: "pick", id: m.id, show: false });
          break;
        case "hits":
          lastHits = { type: "hits", hits: m.hits, active: m.active };
          if (ready.has("map")) send("map", lastHits);
          break;
      }
    });
  }

  // 押す前（指が触れた・マウスが乗った・Tab で選んだ時点）から読み込み始め、押したときにはなるべく表示できているようにする
  const warm = (ev) => viewFor(itemOf(ev.target));
  for (const type of ["pointerover", "touchstart", "focusin"]) $nav.addEventListener(type, warm, { passive: true });
  // preload: true のものは、カレンダーを読み込み終えて手が空いてから、1つずつ裏で読み込んでおく
  // （同じスレッドで動くので、2つ同時に起こすとカレンダーの操作が止まる。通信量を抑える設定のときは先読みしない）
  const idle = window.requestIdleCallback ? (fn) => requestIdleCallback(fn, { timeout: 5000 }) : (fn) => setTimeout(fn, 300);
  window.addEventListener("load", () => {
    if (navigator.connection?.saveData) return;
    const queue = items.filter((it) => it.preload);
    const next = () => {
      const it = queue.shift();
      if (!it) return;
      const $f = viewFor(it).querySelector("iframe");
      if (!$f) return idle(next); // オフラインで iframe を入れていないときは、次へ
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        idle(next);
      };
      $f.addEventListener("load", () => setTimeout(go, 300), { once: true });
      setTimeout(go, 8000); // 読み込み終わりを待てないとき（すでに読み込み済みなど）
    };
    setTimeout(() => idle(next), 1000);
  });
})();
