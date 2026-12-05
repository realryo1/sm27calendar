// PWA：Service Worker の登録と、インストール（ホーム画面に追加）の案内と、新しい内容の知らせ。新しいドメインと手元だけ。
// github.io（SM27_SITE が "pages"）は登録せず、このページの登録と sm27- のキャッシュを消す（解除用の sw.js（tools/sw-pages.js）の更新を待たないため。
// 同じオリジンの運行情報には触れない）。ただし前の版の Service Worker がこのページを制御しているときは、ここで解除すると
// 制御したまま残り（閉じるまで）、消したキャッシュを作り直してしまう。そのときは解除用の sw.js に更新し、キャッシュの削除・解除・読み込み直しを任せる
(() => {
  const pages = self.SM27_SITE === "pages";
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    if (pages) {
      navigator.serviceWorker
        .getRegistration()
        .then((r) => (navigator.serviceWorker.controller ? r?.update() : r?.unregister()))
        .catch(() => {});
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sm27-")).map((k) => caches.delete(k))))
          .catch(() => {});
      }
    } else {
      window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    }
  }

  // github.io の引っ越しの案内（config.js の migrate）。インストールしたアプリの中でも、開くたびに出す（×でそのときだけ閉じる）。
  // 出すときは、github.io のアプリのインストール案内は出さない
  const migrate = window.TT_DATA.migrate;
  // 見出しの下に、今のアイコン ⇒ 新しいアイコン（assets/img/app/。github.io では消さずに残す。tools/split-sites.sh）を並べる。
  // 手元（"dev"＝LiveServer など）では出さない。github.io（"pages"）だけ出す
  if (migrate?.enabled && self.SM27_SITE === "pages") {
    const { esc, appUrl } = window.TT_UTIL; // 行き先は公開のURL（util.js）
    // 開く代わりに URL を表示してコピーさせる。インストール済みのアプリ（Android の WebAPK）は、外のリンクをアプリ内のブラウザ（Custom Tab）で開くため
    const $m = document.createElement("div");
    $m.className = "migrate";
    $m.setAttribute("role", "dialog");
    $m.setAttribute("aria-modal", "true");
    $m.setAttribute("aria-labelledby", "migrateTitle");
    $m.innerHTML = `<div class="migrate__card">
        <p class="migrate__title" id="migrateTitle">${esc(migrate.title)}</p>
        <p class="migrate__icons">
          <img src="assets/img/icon-maskable-512.png" alt="今のアイコン" width="56" height="56">
          <span aria-hidden="true">⇒</span>
          <img src="assets/img/app/icon-maskable-512.png" alt="新しいアイコン" width="56" height="56">
        </p>
        <p class="migrate__text">${migrate.text}</p>
        <p class="migrate__url" id="migrateUrl">${esc(appUrl)}</p>
        <button type="button" class="migrate__btn" data-copy>${esc(migrate.button)}</button>
        <button type="button" class="migrate__close" aria-label="閉じる">×</button>
      </div>`;
    $m.querySelector(".migrate__close").addEventListener("click", () => $m.remove());
    const $copy = $m.querySelector("[data-copy]");
    $copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(appUrl);
        $copy.textContent = "コピーしました";
      } catch {
        // クリップボードが使えないときは、URL の文字を選んだ状態にして、長押しでコピーできるようにする
        const range = document.createRange();
        range.selectNodeContents($m.querySelector("#migrateUrl"));
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        $copy.textContent = "URLを選びました";
      }
    });
    document.body.append($m);
    return;
  }

  // github.io はインストールできない（マニフェストを消している）ので、インストールの案内も出さない。パッケージ版（file://）も同じ。
  // どちらも Service Worker が無いので、新しい内容の知らせも出さない
  if (pages || TT_UTIL.file) return;

  // 案内のカード。インストールの案内と、新しい内容の知らせで使い回す（同じ場所に出るので、重ねない）
  const $card = document.createElement("div");
  $card.className = "install";
  $card.hidden = true;
  $card.setAttribute("role", "dialog");
  document.body.append($card);
  // 上端のバー（app.css の .install::after）が10秒で無くなったら、フェードアウトして閉じる。今回だけ閉じ、次に開いたときはまた出す
  $card.addEventListener("animationend", (ev) => {
    if (ev.animationName === "install-timer") $card.classList.add("is-leaving");
    if (ev.animationName === "install-out") {
      $card.hidden = true;
      $card.classList.remove("is-leaving");
    }
  });
  function card(label, html, onClose) {
    $card.innerHTML = `
      <img class="install__icon" src="assets/img/icon-maskable-512.png" alt="" width="48" height="48">
      <div class="install__body">${html}</div>
      <button type="button" class="install__close" aria-label="閉じる">×</button>`;
    $card.setAttribute("aria-label", label);
    $card.dataset.kind = label;
    // 出ている途中で中身を替えたときも、残り時間のバーを初めからにする
    $card.hidden = true;
    $card.classList.remove("is-leaving");
    void $card.offsetWidth;
    $card.hidden = false;
    $card.querySelector(".install__close").addEventListener("click", () => {
      $card.hidden = true;
      onClose?.();
    });
  }

  // 新しい内容の知らせ：sw.js が裏で取り直したファイルが変わっていたとき（sm27-updated）と、新しい版の Service Worker に替わったとき
  // （初めての登録で替わったときは出さない）。キャッシュはもう新しいので、更新ボタンのように取り直さず、読み込み直すだけ。開いている間に1回だけ出す
  const UPDATE_LABEL = "更新があります！";
  const sw = navigator.serviceWorker;
  if (sw) {
    let told = false;
    const hadController = !!sw.controller;
    const tell = () => {
      if (told) return;
      told = true;
      card(UPDATE_LABEL, `<p class="install__title">${UPDATE_LABEL}</p>
        <button type="button" class="install__btn" data-reload>更新する</button>`);
      $card.querySelector("[data-reload]").addEventListener("click", () => location.reload());
    };
    sw.addEventListener("message", (ev) => ev.data?.type === "sm27-updated" && tell());
    sw.addEventListener("controllerchange", () => hadController && tell());
  }

  const standalone = matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || navigator.standalone === true;
  if (standalone) return;

  // X の内蔵ブラウザ（iPhone）はホーム画面に追加できないので、追加の手順の案内は出さない
  const ua = navigator.userAgent;
  if (/Twitter for iPhone/.test(ua)) return;

  const DISMISS_KEY = "sm27-install-dismissed";
  const dismissed = () => {
    try {
      return localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  };
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1);

  let deferred = null;
  function show(html) {
    if (!$card.hidden && $card.dataset.kind === UPDATE_LABEL) return; // 新しい内容の知らせが出ているときは、上書きしない
    card("アプリとしてインストール", html, () => {
      try {
        localStorage.setItem(DISMISS_KEY, "1");
      } catch {}
    });
    $card.querySelector("[data-install]")?.addEventListener("click", async () => {
      if (!deferred) return;
      deferred.prompt();
      await deferred.userChoice.catch(() => {});
      deferred = null;
      $card.hidden = true;
    });
  }

  // Chrome / Edge / Android：インストールダイアログを出す
  window.addEventListener("beforeinstallprompt", (ev) => {
    ev.preventDefault();
    deferred = ev;
    if (dismissed()) return;
    show(`<p class="install__title">アプリとしてインストール</p>
      <p class="install__text">・オフラインでもすぐ見れる！<br>・アプリのように見やすい！</p>
      <button type="button" class="install__btn" data-install>インストール</button>`);
  });
  window.addEventListener("appinstalled", () => ($card.hidden = true));

  // iOS Safari：自動のダイアログがないので、ホーム画面への追加手順を案内する
  if (isIOS && !dismissed()) {
    show(`<p class="install__title">ホーム画面に追加</p>
      <p class="install__text">・オフラインでもすぐ見れる！<br>・アプリのように見やすい！<br>
        右下「 … 」の 「<svg class="install__share" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
       共有 」から「ホーム画面に追加」しよう！</p>`);
  }
})();
