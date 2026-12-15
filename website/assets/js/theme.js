// テーマ（ライト／ダーク／OS追従）の一元管理（全ページの head で defer なしに読み込み、初期描画のちらつきを防ぐ）。
// 現在は UI ボタンを置いておらず OS の prefers-color-scheme に自動追従する（既定："system"）。
// 将来切替ボタンを置くときは window.SM27_THEME の API を呼ぶだけで、親枠・全 iframe・周辺の地図・theme-color・別タブまで一括連動する：
//   SM27_THEME.get()      → "system" | "light" | "dark"（保存された設定）
//   SM27_THEME.resolved() → "light" | "dark"（いま描画中のテーマ）
//   SM27_THEME.isDark()   → boolean
//   SM27_THEME.set(mode)  → "system" | "light" | "dark" を設定（"system" は保存を削除して OS 追従へ戻す）
//   SM27_THEME.toggle()   → いま見えている色の反対へ切替（OS 設定と一致する側へ戻すときは "system" に戻す）
(() => {
  const KEY = "sm27-theme";
  const isFile = location.protocol === "file:";
  const msgOrigin = isFile ? "*" : location.origin;
  const sameOrigin = (ev) => isFile || ev.origin === location.origin;
  const q = matchMedia("(prefers-color-scheme: dark)");

  const normalize = (v) => (v === "light" || v === "dark" ? v : "system");
  const read = () => {
    try {
      return normalize(localStorage.getItem(KEY));
    } catch {
      return "system";
    }
  };
  const resolvedOf = (mode) => (mode === "system" ? (q.matches ? "dark" : "light") : mode);

  let mode = read();
  let resolved = resolvedOf(mode);

  // iOS Safari は既存 <meta name="theme-color"> の content 書き換えを再描画しないことがあるため要素ごと差し替える。
  // 色は年の theme.css の --col-paper から動的に読む（CSS 読み込み前はスキップし、DOMContentLoaded / load で追随）
  const syncThemeColor = () => {
    const old = document.querySelector('meta[name="theme-color"]');
    if (!old) return;
    const c = getComputedStyle(document.documentElement).getPropertyValue("--col-paper").trim();
    if (!c || old.content === c) return;
    const m = document.createElement("meta");
    m.name = "theme-color";
    m.content = c;
    old.remove();
    document.head.append(m);
  };

  const broadcast = (next) => {
    const msg = { sm27: "theme", mode: next };
    if (window.parent !== window) {
      try {
        window.parent.postMessage(msg, msgOrigin);
      } catch {}
      return;
    }
    for (const f of document.querySelectorAll("iframe")) {
      try {
        f.contentWindow?.postMessage(msg, msgOrigin);
      } catch {}
    }
  };

  const apply = (next, { notify = true, relay = false } = {}) => {
    mode = normalize(next);
    resolved = resolvedOf(mode);
    const dark = resolved === "dark";
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.content = mode === "system" ? "light dark" : mode;
    syncThemeColor();
    if (relay) broadcast(mode);
    if (notify) dispatchEvent(new CustomEvent("sm27-theme", { detail: { mode, resolved, dark } }));
  };

  const set = (next) => {
    const m = normalize(next);
    try {
      if (m === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, m);
    } catch {}
    apply(m, { notify: true, relay: true });
  };

  const toggle = () => {
    const target = resolved === "dark" ? "light" : "dark";
    const sys = q.matches ? "dark" : "light";
    set(target === sys ? "system" : target);
  };

  // 初回同期（FOUC 防止のため即座に適用）
  apply(mode, { notify: false });

  q.addEventListener("change", () => {
    if (mode === "system") apply("system");
  });
  addEventListener("storage", (ev) => {
    if (ev.key === KEY || ev.key === null) apply(read());
  });
  addEventListener("message", (ev) => {
    if (!sameOrigin(ev)) return;
    const d = ev.data;
    if (d?.sm27 === "theme") {
      const m = normalize(d.mode);
      const changed = m !== mode || resolvedOf(m) !== resolved;
      apply(m, { notify: changed, relay: window.parent === window && ev.source !== window });
    } else if (d?.sm27 === "theme-ask" && window.parent === window) {
      try {
        ev.source?.postMessage({ sm27: "theme", mode }, msgOrigin);
      } catch {}
    }
  });
  if (window.parent !== window) {
    try {
      window.parent.postMessage({ sm27: "theme-ask" }, msgOrigin);
    } catch {}
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncThemeColor();
  });
  addEventListener("DOMContentLoaded", syncThemeColor);
  addEventListener("load", syncThemeColor);
  addEventListener("pageshow", syncThemeColor);

  window.SM27_THEME = {
    get: () => mode,
    resolved: () => resolved,
    isDark: () => resolved === "dark",
    set,
    toggle,
  };
})();
