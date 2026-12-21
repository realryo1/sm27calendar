// 更新ボタンと、起動時の最新の確認（枠の index.html が読む）。
// 更新ボタンはカレンダーの時間割の右上にあり、押されると calendar/app.js が知らせてくる。更新はアプリ全体（枠・カレンダー・グッズ・マップ）の
// キャッシュを取り直して読み込み直すので、枠で行う。吹き出し（toast）はボタンのそばに出すので、カレンダーに頼む（nav.js の SM27_HOME.send）
(() => {
  const { updatedAt } = window.TT_DATA;
  const home = window.SM27_HOME;
  const toast = (msg, ms, sub) => home.send({ type: "toast", msg, ms, sub });

  async function fetchCodeList(codeList, onItem) {
    const configUrl = new URL("assets/js/config.js", location.href).href;
    let nextUpdatedAt = "";
    const codeRes = await Promise.all(
      codeList.map(async (u) => {
        const r = await fetch(u, { cache: "no-cache" });
        if (r.ok && u === configUrl) {
          nextUpdatedAt = (await r.text()).match(/updatedAt:\s*"([^"]+)"/)?.[1] || "";
        }
        onItem?.(u);
        return r;
      }),
    );
    if (codeRes.some((r) => !r.ok)) throw new Error("fetch failed");
    return nextUpdatedAt;
  }

  // キャッシュ（PRECACHE・版が変わった画像）と Service Worker をすべて最新に揃える（pwa.js の「更新があります！」や起動時確認とも共用）
  async function syncCache(onProgress) {
    // 先に最新を取得できるか確かめる（失敗したら今のキャッシュは消さない＝オフラインで真っ白にならない）
    // まず最新の precache.js を取得して評価し、コード側・画像側の最新一覧を得る（1回の押下で新しい画像リストも反映する）
    const prevSw = navigator.serviceWorker?.controller;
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
      // フォルダのページ（枠・calendar/・goods/・map/）は ?embed=1 などの引数が付いても中身は同じ（sw.js も引数を無視して保存する）。
      // 引数を外して、条件付き取得（304）のできる URL に寄せる。#日付 も外す（付いたままだと、同じページを別の URL として2回取得する）
      .map((u) => {
        const x = new URL(u);
        x.hash = "";
        if (x.pathname.endsWith("/")) x.search = "";
        return x.href;
      });
    const codeList = [...new Set(codeUrls)];
    const total = 1 + codeList.length + staleImgs.length;
    let done = 1;
    onProgress?.("precache.jsを更新中…", `${done}/${total}`);
    const nextUpdatedAt = await fetchCodeList(codeList, (u) => {
      const name = decodeURIComponent(new URL(u).pathname.split("/").filter(Boolean).pop() || "index.html");
      onProgress?.(`${name}を更新中…`, `${++done}/${total}`);
    });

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
            onProgress?.(`${name}を更新中…`, `${++done}/${total}`);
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
    } else if (prevSw) {
      // 上の取得は Service Worker を通り、コードのキャッシュ（sm27-版）はもう最新なので消さない（消すと、読み込み直しと登録し直しで同じファイルを2回取り直す）。
      // sw.js だけ確かめ、版が上がっていれば新しい Service Worker に替わるのを待ってから読み込み直す（install は前の版のキャッシュの取って間もない分を写して使う）
      const reg = await navigator.serviceWorker.getRegistration();
      await reg?.update().catch(() => {});
      const sw = reg?.installing || reg?.waiting;
      if (sw) {
        await Promise.race([
          new Promise((ok) => {
            const done = () => (sw.state === "activated" || sw.state === "redundant") && ok();
            sw.addEventListener("statechange", done);
            done();
          }),
          new Promise((ok) => setTimeout(ok, 10000)),
        ]);
      }
      // 途中で新しい Service Worker へ切り替わった場合、旧版の3分以内の応答が写っている可能性があるため、新しいキャッシュへもう一度だけ条件付き取得（304中心）を通す
      if (navigator.serviceWorker.controller && navigator.serviceWorker.controller !== prevSw) {
        await fetch(precacheUrl, { cache: "no-cache" });
        await fetchCodeList(codeList);
      }
      // グッズガチャ（goods/gacha/）は PRECACHE に無く、上では取り直さないので、開いたときに保存された分を捨てる（次に開いたときに最新を取得する）
      const gacha = new URL("goods/gacha/", location.href).href;
      for (const k of (await caches.keys()).filter((k) => /^sm27-v\d+$/.test(k))) {
        const cache = await caches.open(k);
        await Promise.all((await cache.keys()).filter((r) => r.url.startsWith(gacha)).map((r) => cache.delete(r)));
      }
    } else {
      // Service Worker を通していない（登録の途中など）ときは、上の取得がキャッシュに入っていないので、コードのキャッシュを消して登録し直させる。
      // フォント・ライブラリ・画像・地図のキャッシュ（sw.js の FONT_CACHE・LIB_CACHE・IMG_CACHE・MAP_CACHE）は残す。地図の更新は、マップの下の帯の「保存」ボタンの「地図の保存」（map/offline.js）で行う
      if ("caches" in window) await Promise.all((await caches.keys()).filter((k) => k !== "sm27-fonts" && k !== "sm27-lib" && k !== "sm27-img" && k !== "sm27-map").map((k) => caches.delete(k)));
      if ("serviceWorker" in navigator) await Promise.all((await navigator.serviceWorker.getRegistrations()).map((r) => r.unregister()));
    }
    return nextUpdatedAt;
  }
  window.SM27_SYNC_CACHE = syncCache;

  let refreshing = false;
  async function hardRefresh() {
    if (refreshing) return;
    if (!navigator.onLine) return toast("オフラインのため更新できませんでした");
    refreshing = true;
    window.SM27_REFRESHING = true; // 途中で新しい Service Worker に替わっても、pwa.js の「更新があります！」を出さない
    home.send({ type: "refreshing", on: true });
    const msg = "更新中です。オフラインや回線が遅いと表示に時間がかかるかもしれません";
    toast(msg, 30000);
    try {
      const nextUpdatedAt = await syncCache((label, ratio) => toast(msg, 30000, [label, ratio]));
      // サイトのリセット：インストール案内を再び出し、カレンダー・グッズの2カラムの分割率（持ち手）を初期値に戻す。
      // iOS旧版PWAの入れ直し案内（sm27-reinstall-dismissed）は、更新ボタンで版（updatedAt）が変わったときのみリセットする
      try {
        localStorage.removeItem("sm27-install-dismissed");
        localStorage.removeItem("sm27-board-w");
        localStorage.removeItem("sm27-goods-wish-w");
        if (nextUpdatedAt && nextUpdatedAt !== updatedAt) localStorage.removeItem("sm27-reinstall-dismissed");
      } catch {}
      // 読み込み直すと吹き出しが消えるので、印を残して読み込み後に出す
      try {
        sessionStorage.setItem("sm27-refreshed", "1");
      } catch {}
      location.reload();
    } catch {
      refreshing = false;
      window.SM27_REFRESHING = false;
      home.send({ type: "refreshing", on: false });
      toast(navigator.onLine ? "更新できませんでした。通信状況を確認してもう一度お試しください" : "オフラインのため更新できませんでした");
    }
  }
  home.on("refresh", hardRefresh);

  // 更新ボタンで読み込み直したあと、成功を知らせる（カレンダーが読み込み終わったら出る）
  try {
    if (sessionStorage.getItem("sm27-refreshed") === "1") {
      sessionStorage.removeItem("sm27-refreshed");
      toast("更新に成功しました！", 4000);
    }
  } catch {}

  // 起動時に一度だけ assets/js/config.js の最終更新日時を確かめ、新しい情報があれば読み込み直す
  // （sessionStorage の印で、取得できなかった場合などに読み込み直しを繰り返さないようにする）
  (async () => {
    if (!navigator.onLine || TT_UTIL.file) return; // パッケージ版（file://）は取り直す先が無い
    try {
      if (sessionStorage.getItem("sm27-update-checked") === "1") return;
      sessionStorage.setItem("sm27-update-checked", "1");
      const res = await fetch("assets/js/config.js", { cache: "no-cache" });
      if (!res.ok) return;
      const latest = (await res.text()).match(/updatedAt:\s*"([^"]+)"/)?.[1];
      if (latest && latest !== updatedAt && !window.SM27_REFRESHING && !document.querySelector(".migrate--update")) {
        // 他のファイルや Service Worker の更新が終わる前に読み込み直すと、直後に「更新があります！」が出るため、すべて揃えてから読み込み直す
        window.SM27_REFRESHING = true;
        try {
          await syncCache();
          location.reload();
        } catch {
          window.SM27_REFRESHING = false;
        }
      }
    } catch {}
  })();
})();
