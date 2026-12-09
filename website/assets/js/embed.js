// アプリの枠の中（?embed=1。nav.js・index.html の iframe）で開いたときの下ごしらえ（カレンダー calendar/・グッズ goods/・会場マップ map/ で共通。head で defer なしに読む）。
// 画面の端の安全な余白（--safe-t/r/b/l）は親のものを使う。iframe の中は env(safe-area-inset-*) が 0 になるので、そのままだとパンチホールや下のバーに重なる
// （スマホのブラウザは親が 24px。アプリ表示は親も iframe も fullscreen の最低 16px で偶然そろう）
if (new URLSearchParams(location.search).has("embed")) {
  document.documentElement.classList.add("is-embed"); // base.css の .is-embed（グッズ・マップの金の帯を消す・スマホで下を空ける）
  const st = document.documentElement.style;
  const apply = (safe, over) => {
    for (const [k, v] of Object.entries(safe)) st.setProperty(k, v);
    st.setProperty("--embed-nav-h", `${Math.round(over)}px`);
    document.documentElement.classList.toggle("is-embed-bar", over > 0); // 下に帯があるとき（goods/wishlist.css の浮かぶボタンの右端をバーにそろえる）
  };
  const sync = () => {
    try {
      const cs = getComputedStyle(parent.document.documentElement);
      // 下のバーの帯（.app-nav。ボタンの10px上から色がつく）に iframe が重なっている高さ（スマホは帯全体、2カラムはバーの上で止まるので帯の上の余白の分）。
      // 全画面のマップがバーの上で止まるのに使う。下にバーが無いPCの縦バーのときは 0
      const bar = parent.document.querySelector(".app-nav");
      const over = bar && cs.getPropertyValue("--nav-w").trim() === "0px" ? Math.max(0, frameElement.getBoundingClientRect().bottom - bar.getBoundingClientRect().top) : 0;
      const r = frameElement.getBoundingClientRect(); // 枠の中での位置（base.css の body::before のぼかしを枠の背景にそろえる）
      apply({ ...Object.fromEntries(["--safe-t", "--safe-r", "--safe-b", "--safe-l"].map((k) => [k, cs.getPropertyValue(k)])), "--frame-x": `${Math.round(r.left)}px`, "--frame-y": `${Math.round(r.top)}px` }, over);
    } catch {}
  };
  sync();
  addEventListener("resize", sync);
  window.TT_SYNC = sync; // 全画面にするとき（map.js の setFull）にも測り直す
  // パッケージ版（file://）では親のページを読めない（別のオリジンになる）ので、親（nav.js の sendInset）が postMessage で送ってくる値を使う
  addEventListener("message", (ev) => {
    const m = ev.data;
    if (ev.source === parent && m?.sm27 === "embed" && m.safe) apply(m.safe, m.navH);
  });
}
