// グッズガチャ（document/goodsGachaPlan.md の段階2・3：単発・10連・予算パック・デイリーの抽選、開封の演出、結果のカード、共有 URL）。
// 品は assets/2027/data.js の goods.items。画像はリポジトリに持たず、公式サイトから端末で取得する（AGENTS.md）。
// 別オリジンの画像は表示だけで、canvas には描かない（CORS の許可が無い）。
(() => {
  const goods = window.TT_YEAR?.goods || {};
  const SOURCES = goods.imageSources || {};
  const ITEMS = (goods.items || []).filter((it) => it.price > 0);
  const $ = (id) => document.getElementById(id);

  // ---------- レア度（価格帯で決める。境界と色は仮。計画書の未決事項） ----------
  const RARITY = [
    { k: "N", below: 1500 },
    { k: "R", below: 3000 },
    { k: "SR", below: 5000 },
    { k: "SSR", below: 7000 },
    { k: "UR", below: Infinity },
  ];
  const rankOf = (it) => RARITY.findIndex((r) => it.price < r.below);
  const HIGH = 3; // SSR 以上を「高レア」とする

  // ---------- シード付きの乱数（mulberry32）。同じシードとパックから同じ結果になる ----------
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // 品は同じ確率で引く。10連は重複あり（計画書の未決事項。いまは11品しかないため）
  const draw = (seed, n) => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ITEMS[Math.floor(r() * ITEMS.length)]);
  };
  // 予算パック：残りの額で買える品から選び続ける（重複なし）。消化率が低すぎる（90%未満）ときだけ組み直し、いちばん良い組を使う
  const BUDGETS = [5000, 10000, 30000];
  const budgetDraw = (seed, amount) => {
    const r = rng(seed);
    let best = [], bestSum = -1;
    for (let tries = 0; tries < 30 && bestSum < amount * 0.9; tries++) {
      const pool = [...ITEMS], picked = [];
      let left = amount;
      for (;;) {
        const can = pool.filter((it) => it.price <= left);
        if (!can.length) break;
        const it = can[Math.floor(r() * can.length)];
        pool.splice(pool.indexOf(it), 1);
        picked.push(it);
        left -= it.price;
      }
      const sum = amount - left;
      if (sum > bestSum) [best, bestSum] = [picked, sum];
    }
    return best;
  };
  // デイリー：日本時間の日付から作ったシードで、全員同じ1品
  const jstDate = (t = Date.now()) => new Date(t + 9 * 3600e3).toISOString().slice(0, 10); // "2026-12-21"
  const msToNextDay = () => 86400e3 - ((Date.now() + 9 * 3600e3) % 86400e3);
  const hash = (s) => { let h = 0x811c9dc5; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 0x01000193); return h >>> 0; }; // FNV-1a

  // ---------- パック（kind："1"・"10"・"b金額"・"daily"） ----------
  const packOf = (kind, seed, day) => {
    if (kind === "1" || kind === "10") return { kind, seed, name: kind === "1" ? "単発" : "10連", items: draw(seed, +kind) };
    const amount = +kind.slice(1);
    if (kind[0] === "b" && BUDGETS.includes(amount)) return { kind, seed, amount, name: `予算${yen(amount)}`, items: budgetDraw(seed, amount) };
    if (kind === "daily" && /^\d{4}-\d{2}-\d{2}$/.test(day)) return { kind, day, name: "デイリー", items: draw(hash(`daily-${day}`), 1) };
    return null;
  };
  const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
  // 共有 URL（?p=パック&s=シード（36進）、デイリーは ?p=daily&d=日付）。開いた側で同じ開封を再現する
  const urlOf = (p) => {
    const q = new URLSearchParams({ p: p.kind });
    if (p.kind === "daily") q.set("d", p.day);
    else q.set("s", p.seed.toString(36));
    return `${location.origin}${location.pathname}?${q}`;
  };
  const fromUrl = () => {
    const q = new URLSearchParams(location.search);
    const kind = q.get("p"), s = q.get("s");
    if (!kind) return null;
    const seed = s && /^[0-9a-z]{1,7}$/.test(s) ? parseInt(s, 36) >>> 0 : null;
    return kind === "daily" ? packOf(kind, null, q.get("d")) : seed !== null ? packOf(kind, seed) : null;
  };

  // ---------- 設定（演出の長さ・音）。端末に保存する ----------
  const FX_KEY = "sm27-gacha-fx";
  const SOUND_KEY = "sm27-gacha-sound";
  const BUDGET_KEY = "sm27-gacha-budget";
  const store = {
    get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  const fxSel = $("fx"), soundBox = $("sound");
  fxSel.value = store.get(FX_KEY, "all");
  soundBox.checked = store.get(SOUND_KEY, "0") === "1";
  fxSel.onchange = () => store.set(FX_KEY, fxSel.value);
  soundBox.onchange = () => { store.set(SOUND_KEY, soundBox.checked ? "1" : "0"); if (soundBox.checked) audio(); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- 画像（結果が決まってから、出た品の分だけ取得する） ----------
  const srcOf = (it) => (it.img?.src ? SOURCES[it.img.src]?.url : it.img?.url) || "";
  // 出典：公式サイトの商品ページに載っている画像はそのページ、ほかは画像そのもの
  const creditOf = (it) => {
    const url = srcOf(it);
    if (!url) return null;
    const host = new URL(url).hostname;
    const label = host.endsWith("snowmiku.com") ? "SNOW MIKU 2027 公式サイト" : host.endsWith("hmv.co.jp") ? "HMV" : host;
    const page = it.url && new URL(it.url).hostname === host ? it.url : url;
    return { label, page };
  };
  // 読み込み（失敗・時間切れでも先へ進む。カードは品名・価格・レア度だけで成り立つ）
  const loadImg = (url) =>
    new Promise((resolve) => {
      if (!url) return resolve(null);
      const img = new Image();
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      const done = (ok) => { clearTimeout(timer); resolve(ok ? img : null); };
      const timer = setTimeout(() => done(false), 6000);
      img.onload = () => done(true);
      img.onerror = () => done(false);
      img.src = url;
    });

  // 画像を四角い枠に収める。uv（0〜1の切り抜き）があればその範囲を、枠いっぱいに縦横比を保って入れる（contain）。
  // 枠は正方形なので、幅・高さ・位置はすべて枠に対する % で書ける
  const placeImg = (img, uv) => {
    const W = img.naturalWidth, H = img.naturalHeight;
    const [u0, v0, u1, v1] = uv || [0, 0, 1, 1];
    const w = (u1 - u0) * W, h = (v1 - v0) * H;
    const k = Math.min(1 / w, 1 / h);
    Object.assign(img.style, {
      width: `${W * k * 100}%`,
      height: `${H * k * 100}%`,
      left: `${(-u0 * W * k + (1 - w * k) / 2) * 100}%`,
      top: `${(-v0 * H * k + (1 - h * k) / 2) * 100}%`,
    });
  };

  // ---------- 音（WebAudio。資産を持たない）・振動 ----------
  let ctx = null;
  const audio = () => {
    if (!soundBox.checked) return null;
    try { ctx ||= new AudioContext(); if (ctx.state === "suspended") ctx.resume(); } catch { return null; }
    return ctx;
  };
  const tone = (freq, at, dur = 0.18, type = "sine", vol = 0.12) => {
    const a = audio();
    if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.value = freq;
    const t = a.currentTime + at;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  };
  const sfx = {
    tear: () => { for (let i = 0; i < 6; i++) tone(300 + Math.random() * 900, i * 0.025, 0.05, "sawtooth", 0.03); },
    flip: (rank) => tone(660 + rank * 110, 0, 0.12, "triangle", 0.08),
    fanfare: (rank) => [523, 659, 784, 1047, 1319].slice(0, rank + 1).forEach((f, i) => tone(f, i * 0.09, 0.4, "triangle", 0.1)),
  };
  const buzz = (p) => { try { navigator.vibrate?.(p); } catch {} };

  // ---------- 開封 ----------
  const stage = $("stage"), cardsEl = $("cards"), result = $("result");
  const yen = (n) => `¥${n.toLocaleString("ja-JP")}`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0; // いまの開封の番号（閉じる・もう1回で古い開封の続きを止める）
  let skip = null; // 押したら残りの演出をとばす
  let lastPack = null;
  const md = (day) => day.slice(5).split("-").map(Number).join("/"); // "2026-12-21" → "12/21"

  const cardEl = (it, i) => {
    const rank = rankOf(it);
    const el = document.createElement("div");
    el.className = `card r${rank}`;
    el.style.setProperty("--i", i);
    const credit = creditOf(it);
    el.innerHTML = `
      <div class="card__inner">
        <div class="card__back"></div>
        <div class="card__front">
          <div class="card__art"></div>
          <span class="card__rar">${RARITY[rank].k}</span>
          <p class="card__name"></p>
          <p class="card__price">${yen(it.price)}${it.unit ? `<small>（${it.unit}）</small>` : ""}</p>
          ${credit ? `<a class="card__credit" target="_blank" rel="noopener noreferrer"></a>` : ""}
          <span class="card__holo"></span>
        </div>
      </div>`;
    el.querySelector(".card__name").textContent = it.name;
    if (credit) {
      const a = el.querySelector(".card__credit");
      a.href = credit.page;
      a.textContent = `画像：${credit.label}`;
    }
    // 傾けると光が動く（マウス・指の位置）
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height).toFixed(3));
    });
    el.addEventListener("pointerleave", () => { el.style.removeProperty("--mx"); el.style.removeProperty("--my"); });
    return el;
  };

  const confetti = (rank) => {
    const box = $("confetti");
    box.replaceChildren();
    if (rank < HIGH || reduced.matches) return;
    const colors = rank >= 4 ? ["#D9CA5E", "#fff6c2", "#e9a1eb", "#ffffff"] : ["#DD67E2", "#F7BFFF", "#9185DE", "#ffffff"];
    for (let i = 0; i < 60; i++) {
      const s = document.createElement("span");
      s.style.cssText = `--x:${Math.random() * 100}vw;--dx:${(Math.random() - 0.5) * 30}vw;--r:${Math.random() * 720 - 360}deg;--d:${1.6 + Math.random() * 1.4}s;--delay:${Math.random() * 0.4}s;background:${colors[i % colors.length]}`;
      box.append(s);
    }
  };

  // 開封の結果を見せる。via3d：3Dのパックを切り終えたところから続ける（パックの演出は済み。光とカードだけ）
  async function open(p, { via3d = false, images: preloaded } = {}) {
    lastPack = p;
    const my = ++run;
    const alive = () => my === run;
    const items = p.items;
    const n = items.length;
    const top = Math.max(...items.map(rankOf));
    history.replaceState(null, "", urlOf(p)); // アドレスバーの URL がそのまま共有 URL になる
    if (p.kind === "daily" && p.day === jstDate()) { store.set(DAILY_KEY, p.day); tickDaily(); }
    const mode = reduced.matches ? "skip" : fxSel.value;
    const full = mode === "all" || (mode === "high" && top >= HIGH);
    const images = preloaded || items.map((it) => loadImg(srcOf(it))); // 演出の裏で先読み

    // 舞台を出す
    stage.hidden = false;
    stage.className = `stage top${top} ${n > 1 ? "n10" : "n1"} pack-${p.amount ? "budget" : p.kind}${via3d ? " is-dark is-3d is-3d-out" : ""}`;
    result.hidden = true;
    cardsEl.replaceChildren(...items.map(cardEl));
    $("stagePackName").textContent = p.name;
    $("confetti").replaceChildren();
    document.body.style.overflow = "hidden";
    let skipped = !full;
    const skipNow = new Promise((r) => (skip = () => { skipped = true; r(); }));
    const step = (ms) => (skipped ? Promise.resolve() : Promise.race([wait(ms), skipNow]));

    if (via3d) {
      stage.classList.add("is-flash");
      if (top >= HIGH) buzz([30, 40, 60]);
      await step(full ? (top >= HIGH ? 650 : 350) : 200);
      if (!alive()) return;
    } else if (full) {
      stage.classList.add("is-dark");
      await step(250);
      stage.classList.add("is-shake");
      await step(700);
      if (!alive()) return;
      stage.classList.add("is-tear");
      if (!skipped) { sfx.tear(); buzz(20); }
      await step(450);
      stage.classList.add("is-flash");
      if (!skipped && top >= HIGH) buzz([30, 40, 60]);
      await step(top >= HIGH ? 650 : 350);
      if (!alive()) return;
    }
    stage.classList.add("is-dark", "is-open");

    // 画像は読めたときにカードへ入れる（裏返したあとでも。読めなければ品名・価格・レア度だけのカード）
    const cards = [...cardsEl.children];
    cards.forEach((card, i) =>
      images[i].then((img) => {
        if (!alive()) return;
        if (!img) return card.classList.add("no-img");
        img.alt = items[i].name;
        placeImg(img, items[i].img?.uv);
        card.querySelector(".card__art").append(img);
      })
    );
    // カードを1枚ずつ裏返す。画像を少しだけ待ってから（とばしたら待たずに残りを一度に）
    for (let i = 0; i < cards.length; i++) {
      if (!skipped) await Promise.race([images[i], wait(1500), skipNow]);
      if (!alive()) return;
      const card = cards[i];
      card.classList.add("is-flipped");
      if (!skipped) {
        const r = rankOf(items[i]);
        sfx.flip(r);
        if (r >= HIGH) buzz(25);
        await step(r >= HIGH ? 520 : n === 1 ? 300 : 160);
      }
    }
    if (!alive()) return;
    skip = null;
    confetti(top);
    if (!skipped || mode !== "skip") sfx.fanfare(top);
    // 結果の1行（単発・デイリーはカードに書いてあるので、合計は出さない）
    const total = items.reduce((s, it) => s + it.price, 0);
    const best = items.find((it) => rankOf(it) === top);
    const sum = $("sum");
    sum.hidden = false;
    if (p.amount) sum.textContent = `合計 ${yen(total)}　お釣り ${yen(p.amount - total)}　消化率 ${Math.floor((total / p.amount) * 100)}%`;
    else if (n > 1) sum.textContent = `合計 ${yen(total)}　最高 ${RARITY[top].k}`;
    else if (p.kind === "daily") sum.textContent = `${md(p.day)}の1品`;
    else sum.hidden = true;
    // 共有（X の投稿リンク。本文に最高レア度の品名と合計金額）
    const text =
      p.kind === "daily" ? `グッズガチャ ${md(p.day)}の1品：${RARITY[top].k}「${best.name}」`
      : p.amount ? `グッズガチャ 予算${yen(p.amount)}：${n}品 ${yen(total)}（消化率${Math.floor((total / p.amount) * 100)}%）最高${RARITY[top].k}「${best.name}」`
      : n > 1 ? `グッズガチャ ${p.name}：最高${RARITY[top].k}「${best.name}」 合計${yen(total)}`
      : `グッズガチャ ${p.name}：${RARITY[top].k}「${best.name}」`;
    $("post").href = `https://x.com/intent/post?${new URLSearchParams({ text, url: urlOf(p) })}`;
    $("again").hidden = p.kind === "daily"; // デイリーは引き直せない
    result.hidden = false;
  }

  // ---------- 3Dのパック（pack3d.js）：いくつかのパックから選び、線を引いて切る ----------
  const CHOICES = 5;
  const RC = ["#9c99b3", "#2F8FD8", "#9185DE", "#DD67E2", "#D9CA5E"]; // gacha.css の --rc と同じ
  const get3d = () => window.GACHA_3D?.create() ?? Promise.resolve(null);
  // kind のパックを開ける。fixed（共有 URL）は選ばずにそのパックを切る
  async function play(kind, fixed) {
    const mode = reduced.matches ? "skip" : fxSel.value;
    const list = fixed ? [fixed]
      : kind === "daily" ? [packOf("daily", null, jstDate())]
      : Array.from({ length: CHOICES }, () => packOf(kind, newSeed()));
    if (mode === "skip") return open(list[0]);
    const my = ++run;
    skip = null;
    stage.hidden = false;
    stage.className = `stage n1 is-dark is-3d pack-${list[0].amount ? "budget" : list[0].kind}`;
    result.hidden = true;
    cardsEl.replaceChildren();
    $("confetti").replaceChildren();
    document.body.style.overflow = "hidden";
    const g = await get3d();
    if (my !== run) return;
    if (!g) return open(list[0]); // WebGL・three.js が使えなければ、平面のパックの演出
    const i = await g.show(list[0].amount ? "budget" : list[0].kind, list[0].name, list.length);
    if (i == null || my !== run) return;
    const p = list[i];
    const top = Math.max(...p.items.map(rankOf));
    const images = p.items.map((it) => loadImg(srcOf(it))); // 切っているあいだに先読み
    const ok = await g.cut({
      color: RC[top],
      n: p.items.length,
      high: top >= HIGH,
      onCut: () => { sfx.tear(); buzz(20); },
      onBeam: () => buzz([20, 30, 20, 30, 60]),
    });
    if (!ok || my !== run) return;
    open(p, { via3d: true, images });
    setTimeout(() => { if (stage.classList.contains("is-3d-out")) g.stop(); }, 700);
  }

  const close = () => {
    run++;
    skip = null;
    get3d().then((g) => g?.stop());
    stage.hidden = true;
    cardsEl.replaceChildren();
    $("confetti").replaceChildren();
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
  };

  // ---------- 入口 ----------
  const DAILY_KEY = "sm27-gacha-daily";
  let budget = +store.get(BUDGET_KEY, "10000");
  if (!BUDGETS.includes(budget)) budget = 10000;
  const budgetChips = document.querySelectorAll("[data-budget]");
  const showBudget = () => {
    budgetChips.forEach((b) => b.setAttribute("aria-checked", +b.dataset.budget === budget));
    $("budgetAmount").textContent = yen(budget);
  };
  budgetChips.forEach((b) => (b.onclick = () => { budget = +b.dataset.budget; store.set(BUDGET_KEY, budget); showBudget(); }));
  showBudget();
  // デイリー：開けた日は、翌日（日本時間の0時）までの残り時間を出す
  const hms = (ms) => [3600e3, 60e3, 1e3].map((u, i) => String(Math.floor(ms / u) % (i ? 60 : 24)).padStart(2, "0")).join(":");
  function tickDaily() {
    const done = store.get(DAILY_KEY, "") === jstDate();
    const note = $("dailyNote");
    note.hidden = !done;
    if (done) note.textContent = `次まで ${hms(msToNextDay())}`;
  }
  tickDaily();
  setInterval(tickDaily, 1000);

  document.querySelectorAll(".pack").forEach((b) => (b.onclick = () => {
    audio();
    const k = b.dataset.kind;
    play(k === "budget" ? `b${budget}` : k);
  }));
  $("again").onclick = () => { get3d().then((g) => g?.stop()); play(lastPack.kind); };
  $("close").onclick = close;
  $("copy").onclick = async () => {
    const b = $("copy");
    try { await navigator.clipboard.writeText(location.href); b.textContent = "コピーしました"; } catch { b.textContent = "コピーできませんでした"; }
    setTimeout(() => (b.textContent = "リンクをコピー"), 1600);
  };
  // 演出の途中で舞台を押すと、残りをとばす
  stage.addEventListener("click", (e) => { if (skip && !e.target.closest("a, button")) skip(); });
  addEventListener("keydown", (e) => {
    if (stage.hidden) return;
    if (e.key === "Escape") close();
    else if (skip && (e.key === " " || e.key === "Enter")) { e.preventDefault(); skip(); }
  });

  // 共有 URL で開いたら、同じ開封をそのまま見せる（読めない引数なら入口のまま）
  const shared = fromUrl();
  if (shared) play(shared.kind, shared);
  else if (location.search) history.replaceState(null, "", location.pathname);
  // 3Dのパック（three.js）は、パックを押す前に裏で読んでおく
  if (!reduced.matches) (window.requestIdleCallback || setTimeout)(() => get3d());
})();
