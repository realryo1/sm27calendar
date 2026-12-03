// 周辺の地図の「地図の保存」の設定（マップの下の帯の「保存」ボタンから dialog で開く。見た目はほしいものリストのウィンドウに寄せる）。
// ・自動で保存：見た範囲のタイルを保存するか（sw.js が見る。保存するのは tiles.js の範囲だけ）
// ・まとめてダウンロード：tiles.js の範囲のタイルのうち、まだないものを取得して保存する（止められる）。全部そろったら「地図を更新」に変わり、スタイル・タイルの一覧を取り直して、版が変わっていたらタイルを全部取り直す（同じ版なら取らずに「最新です」と出す）
//   （サイトの更新ボタン（refresh.js の hardRefresh）では地図を取り直さない）
// ・保存の内訳の棒：ダウンロードしたもの・自動で保存したもの（どちらも今の地図データの版）・古い版・未保存を色で分ける。
//   タイルには保存したときに x-sm27-src（dl・auto）と x-sm27-ver（地図データの版）を付ける（sw.js の markTile と同じ）
// ・地図データの日付（タイルの一覧の版）と、まとめてダウンロードした日時
// ・保存した地図（タイル）を消す
// 設定は sw.js と共有するため、sm27-map の中の SETTINGS_KEY に JSON で持つ（sw.js の MAP_SETTINGS と同じ URL）
window.GM_MAP_OFFLINE = (() => {
  const CACHE = "sm27-map";
  const ORIGIN = "https://tiles.openfreemap.org";
  const STYLE = `${ORIGIN}/styles/positron`; // map.js の MAPLIBRE.style と同じ
  const SETTINGS_KEY = `${ORIGIN}/.sm27/settings`;
  const Z = 14;
  // まとめてダウンロードで、タイル1枚（TILE_TIMEOUT）か全体（JOB_TIMEOUT）にこれより長くかかったら、そこでやめる（ミリ秒）。見たときの自動保存（sw.js）には効かない
  const TILE_TIMEOUT = 1000;
  const JOB_TIMEOUT = 60 * 1000;
  const TEXT = {
    open: "地図の保存",
    button: "保存",
    title: "地図の保存",
    close: "閉じる",
    auto: "見た範囲を自動で保存",
    on: "する",
    off: "しない",
    saved: (n, all, mb) => `${n} / ${all}枚・${mb}MB`,
    kinds: { dl: "ダウンロード", auto: "自動保存", old: "古い版", none: "未保存" },
    download: "まとめてダウンロード",
    update: "地図を更新",
    stop: "止める",
    offline: "オフラインのため、ダウンロードできません",
    failed: (n) => `${n}枚を取得できませんでした`,
    upToDate: "地図データは最新です",
    cancelled: { tile: "タイルの取得に時間がかかりすぎたためキャンセルしました", total: "ダウンロードに1分以上かかったためキャンセルしました" },
    clear: "保存した地図を消す",
    clearAsk: "保存した地図を消しますか？オフラインでは地図が出なくなります。",
    dataDate: "地図データ",
    downloaded: "ダウンロード",
    never: "—",
    savedLabel: "保存済み",
    // 保存する範囲の説明（tiles.js の範囲を変えたら直す）
    range: "オフライン保存される範囲は、地図の灰色の線の内側です（小樽～札幌～新千歳～苫小牧）。外側は保存しませんが、ネットが繋がっていたら見れます。",
  };
  // パッケージ版（file://）は Service Worker が無く、保存しても地図に使われないので出さない
  const supported = "caches" in window && !TT_UTIL.file;
  const keyOf = (t) => `${ORIGIN}/tiles/${t}.pbf`; // sw.js の mapKey と同じ（セットと版を外した鍵）
  // 保存するタイル（"z/x/y"）：tiles.js の拡大率14のタイルと、それを含む拡大率0〜13のタイル（sw.js の MAP_KEEP と同じ）
  const keep = [
    ...new Set(
      (self.MAP_TILES ?? []).flatMap((t) => {
        const [x, y] = t.split("/").map(Number);
        return Array.from({ length: Z + 1 }, (_, z) => `${z}/${x >> (Z - z)}/${y >> (Z - z)}`);
      }),
    ),
  ];
  const keepSet = new Set(keep);
  const tileOf = (url) => new URL(url).pathname.match(/^\/tiles\/(\d+\/\d+\/\d+)\.pbf$/)?.[1];
  const verOf = (tmpl) => tmpl?.match(/\/([^/]+)\/\{z\}/)?.[1] ?? ""; // タイルの URL の形 …/<セット>/<版>/{z}/{x}/{y}.pbf の版
  // タイルの一覧（TileJSON）の URL：スタイルのベクタのソースの url（OpenFreeMap が planet と予備の backup_planet を切り替えるので、決め打ちにしない）
  const indexUrl = async (cache) => {
    try {
      const res = (await cache.match(STYLE)) ?? (await fetch(STYLE));
      return Object.values((await res.json()).sources).find((s) => s.type === "vector" && s.url)?.url ?? `${ORIGIN}/planet`;
    } catch {
      return `${ORIGIN}/planet`;
    }
  };

  async function readSettings(cache) {
    try {
      return { auto: true, ...(await (await cache.match(SETTINGS_KEY))?.json()) };
    } catch {
      return { auto: true };
    }
  }
  const writeSettings = async (cache, patch) => cache.put(SETTINGS_KEY, new Response(JSON.stringify({ ...(await readSettings(cache)), ...patch }), { headers: { "content-type": "application/json" } }));

  // ---------- 画面 ----------
  const $dlg = document.createElement("dialog");
  $dlg.className = "gm-mapset";
  $dlg.setAttribute("aria-label", TEXT.title);
  document.body.append($dlg);
  const { esc } = window.TT_UTIL;
  // tiles：保存済みのタイル → { src: "dl" | "auto", ver, size }。ver は今の地図データの版
  let state = { auto: true, tiles: new Map(), ver: "", dataDate: "", downloadedAt: 0 };
  let job = null; // ダウンロード中：{ failed, abort }
  let lastFailed = 0; // 前のダウンロードで取得できなかった枚数（次に押すまで出す）
  let upToDate = false; // 地図を更新したが、新しい版が無かった（次に押すまで出す）
  let cancelled = null; // 時間がかかりすぎてダウンロードをやめた理由（"tile"：1枚が長い、"total"：全体が長い。次に押すまで出す）
  const mb = (b) => (b / 1048576).toFixed(1);
  const fmtTime = (t) => {
    if (!t) return TEXT.never;
    const d = new Date(t);
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  };
  // 内訳：今の版でダウンロード・今の版で自動保存・古い版（版が分からないものも）・未保存
  function counts() {
    const c = { dl: 0, auto: 0, old: 0, none: 0, bytes: 0 };
    for (const v of state.tiles.values()) {
      c[v.ver && v.ver === state.ver ? v.src : "old"]++;
      c.bytes += v.size;
    }
    c.none = keep.length - state.tiles.size;
    return c;
  }

  function render() {
    const c = counts();
    const pct = (n) => (n / keep.length) * 100;
    const saved = state.tiles.size;
    const fresh = c.dl + c.auto === keep.length;
    $dlg.innerHTML = `<div class="gm-mapset__inner">
      <header class="gm-mapset__head">
        <h2 class="gm-mapset__title">${esc(TEXT.title)}</h2>
        <button type="button" class="gm-mapset__close" data-close aria-label="${esc(TEXT.close)}"></button>
      </header>
      <div class="gm-mapset__body">
        <div class="gm-mapset__row">
          <span>${esc(TEXT.auto)}</span>
          <div class="gm-chips" role="group" aria-label="${esc(TEXT.auto)}">
            <button type="button" class="gm-chip" data-auto="1" aria-pressed="${state.auto}">${esc(TEXT.on)}</button>
            <button type="button" class="gm-chip" data-auto="0" aria-pressed="${!state.auto}">${esc(TEXT.off)}</button>
          </div>
        </div>
        <div class="gm-mapset__dl">
          <p class="gm-mapset__saved"><span>${esc(TEXT.savedLabel)}</span><b>${esc(TEXT.saved(saved, keep.length, mb(c.bytes)))}</b></p>
          <div class="gm-mapset__bar${job ? " is-busy" : ""}" role="img" aria-label="${esc(["dl", "auto", "old", "none"].map((k) => `${TEXT.kinds[k]} ${c[k]}枚`).join("、"))}">${["dl", "auto", "old"]
            .map((k) => (c[k] ? `<i class="is-${k}" style="width:${pct(c[k])}%"></i>` : ""))
            .join("")}</div>
          <ul class="gm-mapset__legend">${["dl", "auto", "old", "none"]
            .filter((k) => c[k] || k === "none")
            .map((k) => `<li class="is-${k}"><i></i>${esc(TEXT.kinds[k])}<b>${c[k]}</b></li>`)
            .join("")}</ul>
          ${(job?.failed ?? lastFailed) ? `<p class="gm-mapset__err">${esc(TEXT.failed(job?.failed ?? lastFailed))}</p>` : ""}
          ${!job && !navigator.onLine ? `<p class="gm-mapset__err">${esc(TEXT.offline)}</p>` : ""}
          ${!job && upToDate ? `<p class="gm-mapset__ok">${esc(TEXT.upToDate)}</p>` : ""}
          ${!job && cancelled ? `<p class="gm-mapset__err">${esc(TEXT.cancelled[cancelled])}</p>` : ""}
        </div>
        <dl class="gm-mapset__dates">
          <dt>${esc(TEXT.dataDate)}</dt><dd>${esc(state.dataDate || TEXT.never)}</dd>
          <dt>${esc(TEXT.downloaded)}</dt><dd>${esc(fmtTime(state.downloadedAt))}</dd>
        </dl>
        <p class="gm-mapset__note">${esc(TEXT.range)}</p>
      </div>
      <footer class="gm-mapset__actions">
        <button type="button" class="gm-mapset__clear" data-clear${job || !saved ? " disabled" : ""}>${esc(TEXT.clear)}</button>
        ${
          job
            ? `<button type="button" class="gm-mapset__main" data-stop>${esc(TEXT.stop)}</button>`
            : c.none || !fresh
              ? `<button type="button" class="gm-mapset__main" data-download${navigator.onLine ? "" : " disabled"}>${esc(TEXT.download)}</button>`
              : `<button type="button" class="gm-mapset__main" data-update${navigator.onLine ? "" : " disabled"}>${esc(TEXT.update)}</button>`
        }
      </footer>
    </div>`;
  }

  // 保存済みのタイル（版・どちらで保存したか・大きさ）、設定、地図データの版と日付（タイルの一覧の URL の版 20261125_… から）を読む
  async function load() {
    const cache = await caches.open(CACHE);
    const s = await readSettings(cache);
    const tiles = new Map();
    for (const r of await cache.keys()) {
      const t = tileOf(r.url);
      if (!t || !keepSet.has(t)) continue;
      const res = await cache.match(r);
      if (!res) continue;
      tiles.set(t, { src: res.headers.get("x-sm27-src") === "dl" ? "dl" : "auto", ver: res.headers.get("x-sm27-ver") ?? "", size: (await res.blob()).size });
    }
    let ver = "";
    try {
      ver = verOf((await (await cache.match(await indexUrl(cache)))?.json())?.tiles?.[0]);
    } catch {}
    const d = ver.match(/^(\d{4})(\d{2})(\d{2})/);
    state = { auto: s.auto, tiles, ver, dataDate: d ? `${d[1]}/${+d[2]}/${+d[3]}` : "", downloadedAt: s.downloadedAt ?? 0 };
  }

  // まとめてダウンロード：今の版でないタイル（未保存・古い版）を取得する。
  // 地図を更新（update）：スタイル・タイルの一覧を取り直し、新しい版でないタイルを全部取り直す（サイトの更新ボタンとは別。重いので、ここで押したときだけ）
  async function download(update) {
    const cache = await caches.open(CACHE);
    const ctrl = new AbortController();
    lastFailed = 0;
    upToDate = false;
    cancelled = null;
    job = { failed: 0, got: 0, abort: () => ctrl.abort() };
    render();
    let todo = [];
    // 全体で JOB_TIMEOUT（1分）より長くかかったら、そこでやめる（取れた分は残す）
    const jobTimer = setTimeout(() => {
      cancelled ??= "total";
      ctrl.abort();
    }, JOB_TIMEOUT);
    try {
      // sw.js は cache: "no-cache" のときだけ保存済みを返さずに取りに行く（保存はここで行う）
      if (update) {
        const res = await fetch(STYLE, { cache: "no-cache", signal: ctrl.signal });
        if (res.ok) await cache.put(STYLE, res);
      }
      const url = await indexUrl(cache);
      let index = update ? null : await cache.match(url);
      if (!index) {
        const res = await fetch(url, { cache: "no-cache", signal: ctrl.signal });
        if (!res.ok) throw new Error();
        await cache.put(url, res.clone());
        index = res;
      }
      const tmpl = (await index.json()).tiles[0];
      state.ver = verOf(tmpl); // 新しい版になったら、ほかの版のタイルは「古い版」になる
      const d = state.ver.match(/^(\d{4})(\d{2})(\d{2})/);
      if (d) state.dataDate = `${d[1]}/${+d[2]}/${+d[3]}`;
      todo = keep.filter((t) => state.tiles.get(t)?.ver !== state.ver);
      render();
      const worker = async () => {
        for (let t; !ctrl.signal.aborted && (t = todo.shift()); ) {
          const [z, x, y] = t.split("/");
          // 1枚でも TILE_TIMEOUT（1秒）より長くかかったら、ダウンロード全体をそこでやめる（回線が細いときに長く待たせないため。取れた分は残す）。止めるボタンでも切る
          const one = new AbortController();
          const stop = () => one.abort();
          ctrl.signal.addEventListener("abort", stop);
          const timer = setTimeout(() => {
            cancelled ??= "tile";
            ctrl.abort();
          }, TILE_TIMEOUT);
          try {
            const res = await fetch(tmpl.replace("{z}", z).replace("{x}", x).replace("{y}", y), { cache: "no-cache", signal: one.signal }); // sw.js の保存済み（古い版）を返させない
            if (!res.ok || res.status === 204) throw new Error(); // 204 は sw.js が取れなかったときに返す空（保存済みを空で上書きしない）
            const blob = await res.blob();
            clearTimeout(timer);
            const headers = new Headers(res.headers);
            headers.set("x-sm27-src", "dl");
            headers.set("x-sm27-ver", state.ver);
            await cache.put(keyOf(t), new Response(blob, { headers }));
            state.tiles.set(t, { src: "dl", ver: state.ver, size: blob.size });
            job.got++;
          } catch {
            if (!ctrl.signal.aborted) job.failed++;
          } finally {
            clearTimeout(timer);
            ctrl.signal.removeEventListener("abort", stop);
          }
          if ($dlg.open) render();
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
      // ダウンロードした日時は、タイルを実際に取ったときだけ変える（新しい版が無ければ何も取らず、最新と出す）
      if (!ctrl.signal.aborted && !job.failed && job.got) await writeSettings(cache, { downloadedAt: Date.now() });
      upToDate = update && !job.got && !job.failed && !ctrl.signal.aborted;
      lastFailed = job.failed;
    } catch {
      lastFailed = ctrl.signal.aborted ? 0 : todo.length || keep.length; // タイルの一覧を取れなかった
    }
    clearTimeout(jobTimer);
    job = null;
    await load();
    render();
  }

  async function clear() {
    if (!confirm(TEXT.clearAsk)) return;
    const cache = await caches.open(CACHE);
    await Promise.all((await cache.keys()).filter((r) => tileOf(r.url)).map((r) => cache.delete(r)));
    await writeSettings(cache, { downloadedAt: 0 });
    await load();
    render();
  }

  $dlg.addEventListener("click", async (ev) => {
    if (ev.target === $dlg || ev.target.closest("[data-close]")) return $dlg.close(); // 外側（うしろの暗いところ）か × で閉じる
    const a = ev.target.closest("[data-auto]");
    if (a) {
      state.auto = a.dataset.auto === "1";
      render();
      return writeSettings(await caches.open(CACHE), { auto: state.auto });
    }
    if (ev.target.closest("[data-download]")) return download(false);
    if (ev.target.closest("[data-update]")) return download(true);
    if (ev.target.closest("[data-stop]")) return job?.abort();
    if (ev.target.closest("[data-clear]")) return clear();
  });
  const onNet = () => $dlg.open && !job && render();
  addEventListener("online", onNet);
  addEventListener("offline", onNet);

  async function open() {
    upToDate = false; // 「最新です」「キャンセルしました」は押した直後だけ出す
    if (!job) cancelled = null;
    render();
    $dlg.showModal();
    if (!job) {
      await load();
      render();
    }
  }

  // 開くボタン：マップの下の帯（会場マップの拡大・縮小ボタンの場所。map.css の .gm-osmtools）に置く。
  // アイコンはカレンダーの下のバー（../assets/js/nav.js）と同じ線の描き方の「ダウンロード」
  // 帯の先頭（現在地・縮小・全体・拡大の左。map.js）に足す
  const mount = ($box) => {
    $box.insertAdjacentHTML("afterbegin", `<button type="button" class="gm-osmtools__save" aria-label="${esc(TEXT.open)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10M7.5 9.5 12 14l4.5-4.5"/><path d="M4.5 15v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/></svg>${esc(TEXT.button)}</button>`);
    $box.firstElementChild.addEventListener("click", open);
  };

  return { supported, mount };
})();
