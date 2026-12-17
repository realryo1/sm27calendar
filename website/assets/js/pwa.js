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
  // 見出しの下に、今のアイコン（icon-calendar-512.png。github.io のもの）⇒ 新しいアイコン（icon-app-512.png。新しいドメインのもの）を並べる。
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
          <img src="assets/img/icon-calendar-512.png" alt="今のアイコン" width="56" height="56">
          <span aria-hidden="true">⇒</span>
          <img src="assets/img/icon-app-512.png" alt="新しいアイコン" width="56" height="56">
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

  // インストールの案内のカード（新しい内容の知らせは、引っ越しの案内と同じ形のダイアログで出す）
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
      <img class="install__icon" src="assets/img/icon-app-512.png" alt="" width="48" height="48">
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
  // （初めての登録で替わったときは出さない。更新ボタンや起動時更新の途中（refresh.js の SM27_REFRESHING）も、すぐ読み込み直すので出さない）。
  // 押されたときに、まだ取り直していない先読みページ（map/・goods/）や新しい Service Worker の切り替えまですべて揃えてから読み込み直す（1回で終えるため）。
  // 画面を暗くして真ん中に出し、閉じられない（古い内容のまま使わせない）
  const sw = navigator.serviceWorker;
  if (sw) {
    let told = false;
    const hadController = !!sw.controller;
    const tell = () => {
      if (told || window.SM27_REFRESHING) return;
      told = true;
      $card.hidden = true;
      const $m = document.createElement("div");
      $m.className = "migrate migrate--update";
      $m.setAttribute("role", "alertdialog");
      $m.setAttribute("aria-modal", "true");
      $m.setAttribute("aria-labelledby", "updateTitle");
      $m.innerHTML = `<div class="migrate__card">
          <p class="migrate__title" id="updateTitle">更新があります！</p>
          <button type="button" class="migrate__btn">更新する</button>
        </div>`;
      const $btn = $m.querySelector("button");
      $btn.addEventListener("click", async () => {
        if ($btn.disabled) return;
        $btn.disabled = true;
        $btn.textContent = "更新中…";
        window.SM27_REFRESHING = true;
        try {
          if (navigator.onLine) await window.SM27_SYNC_CACHE?.();
        } catch {}
        location.reload();
      });
      document.body.append($m);
      $btn.focus();
    };
    sw.addEventListener("message", (ev) => ev.data?.type === "sm27-updated" && tell());
    sw.addEventListener("controllerchange", () => hadController && tell());
  }

  const standalone = matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || navigator.standalone === true;
  // iOS のホーム画面アプリで旧版（status-bar-style="default"）のまま入れている人へ、入れ直しを案内する。
  // 旧版は縦向きでも safe-area-inset-top が 0px になる（入れ直すとステータスバー分の値が入るため自動で出なくなる）。
  // カスタムプロパティ --safe-t を直接読むと未解決の env(...) 文字列になる場合があるため、実要素の padding-top で load 後に測る。
  // ×で閉じたときは sm27-reinstall-dismissed に "1" を保存し、更新ボタン（refresh.js）で版が変わったときのみリセットして再表示する
  if (navigator.standalone === true) {
    const REINSTALL_KEY = "sm27-reinstall-dismissed";
    const measureSafeT = () => {
      const $p = document.createElement("div");
      $p.style.cssText = "position:fixed;top:0;left:0;padding-top:var(--safe-t);visibility:hidden;pointer-events:none";
      document.body.append($p);
      const v = parseFloat(getComputedStyle($p).paddingTop) || 0;
      $p.remove();
      return v;
    };
    const checkReinstall = () => {
      if (innerHeight <= innerWidth) return;
      if (measureSafeT() > 0) return;
      let closed = false;
      try {
        closed = localStorage.getItem(REINSTALL_KEY) === "1";
      } catch {}
      if (closed) return;
      const year = String(window.TT_YEAR?.year ?? "");
      let wishEntries = [];
      try {
        const raw = JSON.parse(localStorage.getItem(`sm27-wish-${year}`) || "{}");
        wishEntries = Object.entries(raw).filter(([, n]) => n > 0);
      } catch {}
      const base = new URL("./", location.href).href;
      const hasWish = wishEntries.length > 0;
      const shareUrl = hasWish
        ? `${base}?view=goods&wish=${wishEntries.map(([id, n]) => encodeURIComponent(id) + (n > 1 ? `.${n}` : "")).join(",")}`
        : base;
      const { esc } = window.TT_UTIL;
      const $m = document.createElement("div");
      $m.className = "migrate migrate--reinstall";
      $m.setAttribute("role", "dialog");
      $m.setAttribute("aria-modal", "true");
      $m.setAttribute("aria-labelledby", "reinstallTitle");
      $m.innerHTML = `<div class="migrate__card">
          <div class="migrate__main">
            <p class="migrate__title" id="reinstallTitle">表示範囲が広がりました！</p>
            <p class="migrate__text">ホーム画面から一度削除し、<wbr>もう一度追加すると<wbr>上端まで表示されます。</p>
            ${
              hasWish
                ? `<p class="migrate__note">ほしいものリストが消える場合が<wbr>あります。スクショかURLコピーで<wbr>保存してください。</p>
                   <div class="migrate__qr" hidden aria-label="ほしいものリストのQRコード"></div>`
                : ""
            }
            <p class="migrate__url" id="reinstallUrl" hidden>${esc(shareUrl)}</p>
            <button type="button" class="migrate__btn" data-copy>リンクコピー</button>
          </div>
          <figure class="migrate__shot">
            <img src="${esc(window.TT_YEAR?.event?.reinstallImage || "")}" alt="入れ直し前と入れ直し後の比較">
          </figure>
          <button type="button" class="migrate__close" aria-label="閉じる">×</button>
        </div>`;
      $m.querySelector(".migrate__close").addEventListener("click", () => {
        try {
          localStorage.setItem(REINSTALL_KEY, "1");
        } catch {}
        $m.remove();
      });
      const $copy = $m.querySelector("[data-copy]");
      $copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(shareUrl);
          $copy.textContent = "コピーしました";
        } catch {
          const $u = $m.querySelector("#reinstallUrl");
          $u.hidden = false;
          const range = document.createRange();
          range.selectNodeContents($u);
          const sel = getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          $copy.textContent = "URLを選びました";
        }
      });
      document.body.append($m);
      // 起動直後に遅れて safe-area-inset-top が入った場合は自動で閉じる
      const onResize = () => {
        if (measureSafeT() > 0) {
          $m.remove();
          removeEventListener("resize", onResize);
        }
      };
      addEventListener("resize", onResize);
      // ほしいものリストがあれば QR コードを生成する（wishlist.js と同じライブラリ・SRI）
      if (hasWish) {
        const QR_SRC = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
        const QR_SRI = "sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1";
        Promise.race([
          window.qrcode ? Promise.resolve() : TT_UTIL.loadLib("script", QR_SRC, QR_SRI),
          new Promise((_, ng) => setTimeout(ng, 3000)),
        ])
          .then(() => {
            if (!window.qrcode || !$m.isConnected) return;
            const qr = window.qrcode(0, "M");
            qr.addData(shareUrl);
            qr.make();
            const $qr = $m.querySelector(".migrate__qr");
            if ($qr) {
              $qr.innerHTML = qr.createSvgTag(4, 0);
              $qr.hidden = false;
            }
          })
          .catch(() => {});
      }
    };
    const run = () => requestAnimationFrame(() => requestAnimationFrame(checkReinstall));
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
  }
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
    if (document.querySelector(".migrate--update")) return; // 新しい内容の知らせが出ているときは、重ねない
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
