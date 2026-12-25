// グッズガチャ（document/gachaSpec.md：単発・10連・予算パックの抽選、開封の演出、カードの束を1枚ずつめくる、結果、共有 URL）。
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
    { k: "SSR", below: Infinity },
  ];
  const rankOf = (it) => RARITY.findIndex((r) => it.price < r.below);
  const isFood = (it) => it.floor === "food";
  const labelOf = (it) => (isFood(it) ? "飯" : RARITY[rankOf(it)].k);
  const soundOf = (it, r = rankOf(it)) => (isFood(it) ? "kira1" : r >= 3 ? "cute1" : r === 2 ? "cute2" : null);
  const HIGH = 3; // SSR 以上を「高レア」とする

  // ---------- シード付きの乱数（mulberry32）。同じシードとパックから同じ結果になる ----------
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // シード付きシャッフル（Fisher-Yates）
  const shuffle = (arr, r) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  // 品は同じ確率で引く。10連は重複あり。飯（コラボメニュー）は1回の開封で最大3枚まで
  const FOOD_MAX = 3;
  const draw = (seed, n) => {
    const r = rng(seed);
    const goodsOnly = ITEMS.filter((it) => !isFood(it));
    const out = [];
    let food = 0;
    for (let i = 0; i < n; i++) {
      const pool = food >= FOOD_MAX && goodsOnly.length ? goodsOnly : ITEMS;
      const it = pool[Math.floor(r() * pool.length)];
      if (isFood(it)) food++;
      out.push(it);
    }
    return shuffle(out, r);
  };
  // 予算パック：残りの額で買える品から選び続ける（重複なし・飯は最大3枚）。消化率が低すぎる（90%未満）ときだけ組み直し、いちばん良い組を使う
  const BUDGETS = [10000, 30000];
  const budgetDraw = (seed, amount) => {
    const r = rng(seed);
    let best = [], bestSum = -1;
    for (let tries = 0; tries < 30 && bestSum < amount * 0.9; tries++) {
      const pool = [...ITEMS], picked = [];
      let left = amount, food = 0;
      for (;;) {
        const can = pool.filter((it) => it.price <= left && (food < FOOD_MAX || !isFood(it)));
        if (!can.length) break;
        const it = can[Math.floor(r() * can.length)];
        pool.splice(pool.indexOf(it), 1);
        picked.push(it);
        if (isFood(it)) food++;
        left -= it.price;
      }
      const sum = amount - left;
      if (sum > bestSum) [best, bestSum] = [picked, sum];
    }
    return shuffle(best, r);
  };

  // ---------- パック（kind："1"・"10"・"b金額"） ----------
  const packOf = (kind, seed) => {
    if (kind === "1" || kind === "10") return { kind, seed, name: kind === "1" ? "単発" : "10連", items: draw(seed, +kind) };
    const amount = +kind.slice(1);
    if (kind[0] === "b" && BUDGETS.includes(amount)) return { kind, seed, amount, name: `予算${yen(amount)}`, items: budgetDraw(seed, amount) };
    return null;
  };
  const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
  // 共有 URL（?p=パック&s=シード（36進））。開いた側で同じ開封を再現する
  const urlOf = (p) => `${location.origin}${location.pathname}?${new URLSearchParams({ p: p.kind, s: p.seed.toString(36) })}`;
  const fromUrl = () => {
    const q = new URLSearchParams(location.search);
    const kind = q.get("p"), s = q.get("s");
    if (!kind) return null;
    const seed = s && /^[0-9a-z]{1,7}$/.test(s) ? parseInt(s, 36) >>> 0 : null;
    return seed !== null ? packOf(kind, seed) : null;
  };

  // ---------- 設定 ----------
  // 選ぶ欄は一旦外した（2026-12-22）。また出すときは、ここを選んだ値にする
  const FX = "all"; // 演出："all"（全部見る）・"high"（高レアだけ）・"skip"（とばす）
  const SOUND = false; // 音（合成音）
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
      img.draggable = false; // 払う操作が画像のドラッグにならないように
      const done = (ok) => { clearTimeout(timer); resolve(ok ? img : null); };
      const timer = setTimeout(() => done(false), 6000);
      img.onload = () => img.decode().then(() => done(true), () => done(true)); // 展開まで済ませておく（カードを見せる瞬間に展開すると引っかかる）
      img.onerror = () => done(false);
      img.src = url;
    });

  // 画像を四角い枠に収める。uv（0〜1の切り抜き）があればその範囲を、枠いっぱいに縦横比を保って入れる（contain）。
  // 枠は正方形（gacha.css の .card__art）なので、幅・高さ・位置はすべて枠に対する % で書ける
  const placeImg = (img, uv) => {
    const W = img.naturalWidth, H = img.naturalHeight;
    const [u0, v0, u1, v1] = uv || [0, 0, 1, 1];
    const w = (u1 - u0) * W, h = (v1 - v0) * H;
    const k = Math.min(1 / w, 1 / h) * (uv ? 0.86 : 1); // 切り抜きは品の際までなので、周りを少しあける
    Object.assign(img.style, {
      width: `${W * k * 100}%`,
      height: `${H * k * 100}%`,
      left: `${(-u0 * W * k + (1 - w * k) / 2) * 100}%`,
      top: `${(-v0 * H * k + (1 - h * k) / 2) * 100}%`,
      clipPath: uv ? `inset(${v0 * 100}% ${(1 - u1) * 100}% ${(1 - v1) * 100}% ${u0 * 100}%)` : "", // 隣の品を見せない
    });
  };

  // ---------- 音（切る音は効果音ラボの素材、ほかはWebAudioの合成音）・振動 ----------
  let ctx = null;
  const audio = () => {
    try { ctx ||= new AudioContext(); if (ctx.state === "suspended") ctx.resume(); } catch { return null; }
    return ctx;
  };
  // 切る音（sound/tear.mp3「ラップをちぎる」）と割れた音（sound/shine.mp3「きらーん1」）。
  // 読めないとき（file:// など）は無音で先へ進む
  const SOUND_NAMES = ["tear", "cards-pack-open-2", "slide", "kira1", "cute2", "cute1"];
  const rawSounds = {};
  const fetchSound = (name) =>
    (rawSounds[name] ||= fetch(`sound/${name}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .catch(() => null));
  // ページを開いた直後に全音声のダウンロードだけ先に済ませておく（AudioContext不要）
  SOUND_NAMES.forEach(fetchSound);
  const buffers = {};
  const loadSound = (name) => {
    if (buffers[name]) return buffers[name];
    const a = audio();
    if (!a) return Promise.resolve(null);
    buffers[name] = fetchSound(name)
      .then((ab) => (ab ? a.decodeAudioData(ab.slice(0)) : null))
      .catch(() => null);
    return buffers[name];
  };
  const preloadSounds = () => SOUND_NAMES.forEach(loadSound);
  addEventListener("pointerdown", () => { audio(); preloadSounds(); }, { once: true, capture: true });
  const MASTER_VOL = 0.8; // 全体の音量係数
  const playSound = async (name, vol = 0.9) => {
    const a = audio();
    const b = a && (await loadSound(name));
    if (!b) return;
    const src = a.createBufferSource(), g = a.createGain();
    src.buffer = b;
    g.gain.value = vol * MASTER_VOL;
    src.connect(g).connect(a.destination);
    src.start();
  };
  // 線を引いているあいだ、切る音を繰り返す。速さ（px/ms）で音量と高さを変え、止まれば滑らかに消える
  let tearSrc = null, tearGain = null, tearToken = 0;
  const tearStart = async () => {
    const token = ++tearToken;
    const a = audio();
    const b = a && (await loadSound("tear"));
    if (!b || tearSrc || token !== tearToken) return;
    tearSrc = a.createBufferSource();
    tearSrc.buffer = b;
    tearSrc.loop = true;
    tearGain = a.createGain();
    tearGain.gain.value = 0;
    tearSrc.connect(tearGain).connect(a.destination);
    tearSrc.start();
  };
  const tearMove = (speed) => {
    if (!tearGain || !ctx) return;
    const t = ctx.currentTime;
    tearGain.gain.cancelScheduledValues(t);
    tearGain.gain.setTargetAtTime(Math.min(speed * 1.2, 0.9) * MASTER_VOL, t, 0.03);
    tearSrc.playbackRate.setTargetAtTime(0.9 + Math.min(speed, 1.5) * 0.35, t, 0.03);
  };
  const tearStop = () => {
    tearToken++;
    if (!tearSrc || !tearGain || !ctx) return;
    const src = tearSrc, gain = tearGain, t = ctx.currentTime;
    tearSrc = tearGain = null;
    try {
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.06);
      src.stop(t + 0.08);
    } catch {
      try { src.stop(); } catch {}
    }
  };
  const tone = (freq, at, dur = 0.18, type = "sine", vol = 0.12) => {
    const a = SOUND && audio();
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
  const stage = $("stage"), cardsEl = $("cards"), result = $("result"), skipBtn = $("skipAll");
  const yen = (n) => `¥${n.toLocaleString("ja-JP")}`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0; // いまの開封の番号（閉じる・もう1回で古い開封の続きを止める）
  let skip = null; // 押したら残りのカードを一度にめくる（「スキップ」）
  let flatSkip = null; // 平面のパックの演出の途中で押したら、パックの演出をとばす
  let lastPack = null;

  // 売り場のチップ（どこで買えるか）：data.js の places の名前。places が無い品は売り場の名前（ライブ物販など）。
  // 色はグッズのページのタグと同じ（売り場の予定の色。catalog.js の tagCls）
  const C = window.TT_CATALOG?.(window.TT_YEAR);
  const chipsOf = (it) =>
    it.places?.length
      ? it.places.map((k) => ({ text: goods.places?.[k] ?? k, theme: C?.tagCls(k).match(/theme-\S+/)?.[0] ?? "" }))
      : C ? [{ text: C.whereOf(it).label, theme: "" }] : [];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  // 品名のおよその幅（全角を1とする）。長い品名は字を小さくして3行まで入れる
  const nameWidth = (s) => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? 0.55 : 1), 0);
  // CSS の変数を目標の値へなめらかに寄せる（目標が動き続けても、CSS の transition のように毎回やり直しにならない）。
  // rest は休みの値で、渡さなかった変数はそこへ戻る
  const follow = (el, rest, eps) => {
    const cur = { ...rest };
    let goal = rest, raf = 0, last = 0;
    const step = (t) => {
      const a = 1 - Math.exp(-Math.max(0, Math.min(64, t - last)) / 80);
      last = t;
      let moving = false;
      for (const k in cur) {
        const d = goal[k] - cur[k];
        if (Math.abs(d) < eps) cur[k] = goal[k];
        else { cur[k] += d * a; moving = true; }
        el.style.setProperty(k, cur[k].toFixed(4));
      }
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    return (to) => {
      goal = { ...rest, ...to };
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
  };
  // 束の、傾き・ずれを掛ける前の画面の位置。傾いた形で測ると、傾き→測る値→傾きと回って震える
  const deckRect = () => {
    const o = cardsEl.offsetParent.getBoundingClientRect();
    return { left: o.left + cardsEl.offsetLeft, top: o.top + cardsEl.offsetTop, width: cardsEl.offsetWidth, height: cardsEl.offsetHeight };
  };
  const onDeck = (e) => {
    const r = deckRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return x >= 0 && y >= 0 && x <= r.width && y <= r.height;
  };
  const cardEl = (it, i) => {
    const rank = rankOf(it);
    const el = document.createElement("div");
    el.className = `card ${isFood(it) ? "r-food" : `r${rank}`}`;
    el.style.setProperty("--i", i);
    const credit = creditOf(it);
    el.innerHTML = `
      <div class="card__inner">
        <div class="card__back"></div>
        <div class="card__front">
          <div class="card__art">${credit ? `<a class="card__credit" target="_blank" rel="noopener noreferrer"></a>` : ""}</div>
          <span class="card__rar">${labelOf(it)}</span>
          <div class="card__plate">
            <p class="card__name${nameWidth(it.name) > 18 ? " is-long" : ""}"></p>
            <div class="card__foot">
              <p class="card__chips">${chipsOf(it).map((c) => `<span class="chip ${c.theme}">${esc(c.text)}</span>`).join("")}</p>
              <p class="card__price">${it.unit ? `<small>${esc(it.unit)}</small>` : ""}${yen(it.price)}</p>
            </div>
          </div>
          <span class="card__holo"></span>
        </div>
      </div>`;
    el.querySelector(".card__name").textContent = it.name;
    if (credit) {
      const a = el.querySelector(".card__credit");
      a.href = credit.page;
      a.textContent = `画像：${credit.label}`;
    }
    // 傾けると光が動く（マウス・指の位置）。束では、傾く前の束の位置で測る（deckRect）
    const look = follow(el, { "--mx": 0.5, "--my": 0.5 }, 0.001);
    el.unlook = () => look({});
    el.addEventListener("pointermove", (e) => {
      if (drag?.card) return;
      const deck = cardsEl.matches(".is-deck");
      if (deck && !onDeck(e)) return look({});
      const r = deck ? deckRect() : el.getBoundingClientRect();
      const at = (v) => Math.max(0, Math.min(1, v));
      look({ "--mx": at((e.clientX - r.left) / r.width), "--my": at((e.clientY - r.top) / r.height) });
    });
    el.addEventListener("pointerleave", el.unlook);
    return el;
  };

  const coarse = matchMedia("(pointer: coarse)");
  $("confetti").addEventListener("animationend", (e) => e.target.remove());
  const confetti = (rank) => {
    const box = $("confetti");
    box.replaceChildren();
    if (rank < HIGH || reduced.matches) return;
    const colors = rank >= 3 ? ["#D9CA5E", "#fff6c2", "#e9a1eb", "#ffffff"] : ["#DD67E2", "#F7BFFF", "#9185DE", "#ffffff"];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < (coarse.matches ? 12 : 20); i++) { // 軽量化（スマホはさらに少なめ）
      const s = document.createElement("span");
      s.style.cssText = `--x:${(Math.random() * 100).toFixed(1)}vw;--dx:${((Math.random() - 0.5) * 28).toFixed(1)}vw;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--d:${(1.5 + Math.random() * 1.2).toFixed(2)}s;--delay:${(Math.random() * 0.35).toFixed(2)}s;background:${colors[i % colors.length]}`;
      frag.append(s);
    }
    box.append(frag);
  };

  // 束の重なり：下のカードは奥へずらすだけ（上下左右にはずらさない・傾けない）。束を傾けると下のカードの枠が横からのぞく。
  // list は上から順。裏向きの束は最後の品が一番上で、束ごと裏返すと一番下だった最初の品が一番上に来る
  const stackAt = (list) =>
    list.forEach((c, k) => {
      c.style.setProperty("--sz", Math.min(k, 6) * 9); // 奥へのずれ（px）
      c.style.zIndex = list.length - k;
      c.style.visibility = k > 6 ? "hidden" : ""; // 7枚目より下は同じ位置に隠れて見えないので描かない
    });
  const setTop = (rank) => { stage.classList.remove("top0", "top1", "top2", "top3"); stage.classList.add(`top${rank}`); drawGlow(rank); };
  // 舞台の放射の光の絵（gacha.css の .stage__glow）。レア度が変わったときだけ描く。rank が無ければ消す
  let glowRank = null;
  const drawGlow = (rank) => {
    if (rank === glowRank) return;
    glowRank = rank;
    const x = $("glow").getContext("2d"), R = 256;
    x.clearRect(0, 0, R * 2, R * 2);
    if (rank == null) return;
    const css = getComputedStyle(stage);
    const rc = css.getPropertyValue("--rc").trim(), light = css.getPropertyValue("--rc-light").trim();
    // 18度ごとに6度の光線
    x.fillStyle = `${rc}59`;
    for (let a = 0; a < 360; a += 18) {
      x.beginPath();
      x.moveTo(R, R);
      x.arc(R, R, R, (a * Math.PI) / 180, ((a + 6) * Math.PI) / 180);
      x.fill();
    }
    const fill = (stops) => {
      const g = x.createRadialGradient(R, R, 0, R, R, R);
      stops.forEach(([k, c]) => g.addColorStop(k, c));
      x.fillStyle = g;
      x.fillRect(0, 0, R * 2, R * 2);
    };
    fill([[0, light], [0.24, `${rc}99`], [0.9, `${rc}00`]]); // 中心のにじみ
    x.globalCompositeOperation = "destination-in"; // 外へ向かって消す
    fill([[0, "#000"], [1, "#0000"]]);
    x.globalCompositeOperation = "source-over";
  };
  const restart = (cls) => { stage.classList.remove(cls); requestAnimationFrame(() => stage.classList.add(cls)); };

  // カードの裏の絵（3Dの束と同じ。文字の書体が読めてから作る。読めていなければ CSS のグラデーション）
  // 画像にするのも展開も裏で済ませてから、束に入れる（画面を止めない）
  let backMade = false;
  const makeBack = () => {
    if (backMade || !window.GACHA_3D || !document.fonts?.check('38px "Dela Gothic One"')) return;
    backMade = true;
    window.GACHA_3D.cardBack().toBlob((b) => {
      if (!b) return;
      const img = new Image();
      img.src = URL.createObjectURL(b);
      const set = () => cardsEl.style.setProperty("--card-back", `url(${img.src})`);
      img.decode().then(set, set);
    }, "image/webp", 0.9);
  };

  // 開封の舞台とカード（束）を用意する。via3d：3Dのパックの演出のあとに続ける（暗さ・背景はそのまま）
  // via3d のとき、カードと写真は s.fill() を呼ぶまで作らない（パックが動いている間に作ると、コマ落ちする）
  function setup(p, { via3d = false } = {}) {
    lastPack = p;
    const my = ++run;
    const items = p.items;
    const s = {
      p, items, n: items.length,
      top: Math.max(...items.map(rankOf)),
      alive: () => my === run,
      mode: reduced.matches ? "skip" : FX,
    };
    stage.hidden = false;
    stage.className = `stage ${s.n > 1 ? "n10" : "n1"} pack-${p.amount ? "budget" : p.kind} is-dark${via3d ? " is-3d" : ""}`;
    result.hidden = true;
    skipBtn.hidden = true;
    $("stagePackName").textContent = p.name;
    $("confetti").replaceChildren();
    document.body.style.overflow = "hidden";
    cardsEl.className = `cards is-deck${via3d ? " is-cut" : ""}`;
    topCard = null;
    drawGlow(null);
    tilt();
    cardsEl.removeAttribute("data-count");
    makeBack();
    cardsEl.replaceChildren();
    s.fill = () => {
      if (s.cards || !s.alive()) return;
      s.cards = items.map(cardEl);
      cardsEl.replaceChildren(...s.cards);
      stackAt([...s.cards].reverse());
      // 画像は読めたときにカードへ入れる（めくったあとでも。読めなければ品名・価格・レア度だけのカード）
      s.cards.forEach((card, i) =>
        loadImg(srcOf(items[i])).then((img) => {
          if (!s.alive()) return;
          if (!img) return card.classList.add("no-img");
          img.alt = items[i].name;
          placeImg(img, items[i].img?.uv);
          card.querySelector(".card__art").prepend(img);
        })
      );
    };
    if (!via3d) s.fill();
    return s;
  }
  // 3Dの束を重ねる位置（束の一番上のカードの画面の位置と、下のカードのずれ）
  const deckSpot = () => ({ rect: deckRect() });

  // 次へ（タップ・上下左右に払う・Enter・Space）。払った向き（{ x, y }。タップは右上へ）で終わる
  const TAP = { x: 1, y: -0.2 };
  let waitTap = null;
  let topCard = null; // いま表の一番上のカード（指についてくる）
  const tap = () => new Promise((r) => (waitTap = r));
  const next = (dir = TAP) => { const r = waitTap; waitTap = null; r?.(dir); };
  const throwCard = (card, dir) => {
    playSound("slide", 0.7);
    card.style.setProperty("--tx", dir.x.toFixed(3));
    card.style.setProperty("--ty", dir.y.toFixed(3));
    card.classList.add("is-thrown");
  };
  // 束ごと裏返す（縦の軸で回し、真横を向いたところで表にして、並びを逆にする）
  // （束の傾きは transform、裏返しは rotate。奥行きは舞台の perspective）
  const turnOver = async (cards) => {
    playSound("slide", 0.7);
    await cardsEl.animate([{ rotate: "y 0deg" }, { rotate: "y 90deg" }], { duration: 170, easing: "ease-in" }).finished;
    cardsEl.classList.add("no-anim");
    cards.forEach((c) => c.classList.add("is-flipped"));
    stackAt(cards);
    void cardsEl.offsetWidth;
    cardsEl.classList.remove("no-anim");
    await cardsEl.animate([{ rotate: "y -90deg" }, { rotate: "y 0deg" }], { duration: 320, easing: "cubic-bezier(.2, .9, .3, 1.15)" }).finished;
  };
  // i 枚目が表の一番上に出た
  const shown = (s, i) => {
    const r = rankOf(s.items[i]);
    topCard = s.cards[i];
    if (s.n > 1) cardsEl.dataset.count = `${i + 1} / ${s.n}`;
    setTop(r);
    stage.classList.add("is-open");
    // レア度の音：飯はkira1、SRは可愛く輝く2、SSRは可愛く輝く1（N・Rはめくり音のみ）
    const snd = soundOf(s.items[i], r);
    if (snd) playSound(snd, 0.8);
    if (r >= HIGH) {
      restart("is-flash");
      confetti(r);
      buzz([30, 40, 60]);
    }
  };

  // 束をタップすると束ごと表になり（裏向きで一番下だったカードが一番上に）、タップ・払うたびに一番上を払って次のカードを見せる
  async function reveal(s) {
    const { cards, items, n } = s;
    cardsEl.classList.add("is-live");
    if (s.mode === "skip") return finish(s, true);
    let skipped = false;
    skip = () => { skipped = true; next(); };
    skipBtn.hidden = n === 1;
    // 「高レアだけ」は、束を自動で裏返し、SSR 未満のカードは自動で払う
    const step = (auto) => (skipped ? Promise.resolve(TAP) : auto ? wait(auto).then(() => TAP) : tap());
    await step(s.mode === "high" ? 300 : 0);
    if (!s.alive()) return;
    if (!skipped) {
      // 押したらすぐ束ごと裏返す（震え・画像待ちは無し。画像は読めたときに入る）。指の位置での傾きは戻す
      cards.forEach((c) => c.unlook());
      await turnOver(cards);
      if (!s.alive()) return;
      shown(s, 0);
    }
    for (let i = 1; i < n && !skipped; i++) {
      const dir = await step(s.mode === "high" && rankOf(items[i - 1]) < HIGH ? 450 : 0);
      if (!s.alive()) return;
      if (skipped) break;
      throwCard(cards[i - 1], dir);
      stackAt(cards.slice(i));
      shown(s, i);
    }
    if (n > 1 && !skipped) {
      await step(s.mode === "high" && rankOf(items[n - 1]) < HIGH ? 900 : 0); // 最後の1枚も払ってから一覧へ
      if (!s.alive()) return;
    }
    finish(s, skipped);
  }

  // 結果：10連・予算は全部を一覧に並べ、単発はそのカードの下に結果を出す
  function finish(s, skipped) {
    const { p, items, n, top, cards } = s;
    skip = null;
    waitTap = null;
    topCard = null;
    tilt();
    skipBtn.hidden = true;
    cardsEl.removeAttribute("data-count");
    setTop(top);
    stage.classList.add("is-open", "is-final");
    if (n > 1) {
      // カード出現アニメーション（40ms間隔）に合わせてスライド音を枚数分鳴らす
      for (let i = 0; i < n; i++) setTimeout(() => { if (s.alive()) playSound("slide", 0.5); }, i * 40);
      cardsEl.className = `cards is-grid${n <= 3 ? " is-few" : ""}`;
      cardsEl.style.setProperty("--n", n);
      cardsEl.style.setProperty("--rows3", Math.ceil(n / 3)); // 3列・5列のときの段の数（カードの大きさを決める）
      cardsEl.style.setProperty("--rows5", Math.ceil(n / 5));
      cards.forEach((c) => { c.classList.remove("is-thrown"); c.classList.add("is-flipped"); c.style.zIndex = c.style.visibility = ""; });
    } else {
      cardsEl.classList.add("is-live");
      cards[0].classList.add("is-flipped");
    }
    if (skipped) setTimeout(() => { if (s.alive()) confetti(top); }, 260);
    if (skipped && s.mode !== "skip") {
      const snd = n === 1 ? soundOf(items[0]) : top >= 3 ? "cute1" : top === 2 ? "cute2" : null;
      if (snd) playSound(snd, 0.8);
    }
    // 結果の1行（単発はカードに書いてあるので、合計は出さない）
    const total = items.reduce((a, it) => a + it.price, 0);
    const best = items.find((it) => rankOf(it) === top);
    const sum = $("sum");
    sum.hidden = false;
    if (p.amount) sum.textContent = `合計 ${yen(total)}　お釣り ${yen(p.amount - total)}`;
    else if (n > 1) sum.textContent = `合計 ${yen(total)}　最高 ${RARITY[top].k}`;
    else sum.hidden = true;
    // ウイングベイ小樽コラボフェアのメニューが出た数だけ、ノベルティのステッカー全7種をUV切り抜きで重ね表示（シード再現）
    const STICKER_URL = "https://snowmiku.com/2027/images/subpage/collaboration/wingbay/img-sticker.webp";
    const STICKER_UVS = [
      [0.0188, 0.0210, 0.3193, 0.3050], // 初音ミク
      [0.3497, 0.0210, 0.6508, 0.3050], // 鏡音リン
      [0.6818, 0.0210, 0.9823, 0.3050], // 鏡音レン
      [0.0182, 0.3571, 0.3193, 0.6403], // 巡音ルカ
      [0.3497, 0.3571, 0.6508, 0.6403], // MEIKO
      [0.6812, 0.3571, 0.9823, 0.6403], // KAITO
      [0.3503, 0.6941, 0.6508, 0.9765], // ラビット・ユキネ
    ];
    const stickers = items.filter((it) => it.floor === "food" && it.foodGroup === "wingbay").length;
    const bonus = $("bonus");
    const bonusNote = $("bonusNote");
    const bonusStack = $("bonusStack");
    bonus.hidden = !stickers;
    bonusNote.hidden = !stickers;
    bonusStack.innerHTML = "";
    if (stickers) {
      $("bonusText").textContent = `ステッカー ×${stickers}枚ゲット！`;
      const sr = rng(p.seed ^ 0x571c8e2);
      const show = Math.min(stickers, 10);
      const mid = (show - 1) / 2;
      for (let i = 0; i < show; i++) {
        const [u0, v0, u1, v1] = STICKER_UVS[Math.floor(sr() * STICKER_UVS.length)];
        const du = u1 - u0, dv = v1 - v0;
        const card = document.createElement("div");
        card.className = "bonus__card";
        card.style.setProperty("--i", i);
        card.style.setProperty("--rot", `${(i - mid) * (show > 1 ? 4 : 0)}deg`);
        const img = document.createElement("img");
        img.src = STICKER_URL;
        img.alt = "";
        img.loading = "eager";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        Object.assign(img.style, {
          width: `${(1 / du) * 100}%`,
          height: `${(1 / dv) * 100}%`,
          left: `${(-u0 / du) * 100}%`,
          top: `${(-v0 / dv) * 100}%`,
        });
        card.appendChild(img);
        bonusStack.appendChild(card);
      }
    }
    // 共有（X の投稿リンク。本文に最高レア度の品名と合計金額）
    const bonusText = stickers ? ` ステッカー×${stickers}` : "";
    const text =
      (p.amount ? `グッズガチャ 予算${yen(p.amount)}：${n}品 ${yen(total)}（消化率${Math.floor((total / p.amount) * 100)}%）最高${RARITY[top].k}「${best.name}」`
      : n > 1 ? `グッズガチャ ${p.name}：最高${RARITY[top].k}「${best.name}」 合計${yen(total)}`
      : `グッズガチャ ${p.name}：${labelOf(best)}「${best.name}」`) + bonusText;
    $("post").href = `https://x.com/intent/post?${new URLSearchParams({ text, url: urlOf(p) })}`;
    result.hidden = false;
  }

  // 3Dが使えないとき（平面のパックが揺れて封がちぎれる）と、「とばす」のとき
  async function open(p) {
    const s = setup(p);
    if (s.mode !== "skip") {
      let skipped = false;
      const skipNow = new Promise((r) => (flatSkip = () => { skipped = true; r(); }));
      const step = (ms) => (skipped ? Promise.resolve() : Promise.race([wait(ms), skipNow]));
      await step(250);
      stage.classList.add("is-shake");
      await step(700);
      if (!s.alive()) return;
      stage.classList.add("is-tear");
      if (!skipped) { playSound("cards-pack-open-2", 0.85); buzz(20); }
      await step(450);
      stage.classList.add("is-flash");
      await step(500);
      flatSkip = null;
      if (!s.alive()) return;
    }
    reveal(s);
  }

  // ---------- 3Dのパック（pack3d.js）：棚のフックからパックを取り、線を引いて切る ----------
  // 棚のフック（id は packOf の kind、theme はパックの色。予算パックは金額ごとに1本）
  const SHELF = [
    { id: "1", theme: "1", name: "単発" },
    { id: "10", theme: "10", name: "10連" },
    ...BUDGETS.map((a) => ({ id: `b${a}`, theme: "budget", name: "予算", sub: yen(a) })),
  ];
  const RC = ["#9c99b3", "#2F8FD8", "#9185DE", "#DD67E2", "#D9CA5E"]; // gacha.css の --rc と同じ
  let g3 = null; // 読めた3D（止めるときに使う。読んでいないなら読まない）
  const get3d = () => (window.GACHA_3D?.create() ?? Promise.resolve(null)).then((g) => (g3 = g));
  const body = document.body;

  // 入口：棚（3D）。3Dが使えないとき（WebGL・three.js が無い、動きを減らす設定）は HTML のパックを並べる
  async function home() {
    const my = ++run;
    skip = flatSkip = null;
    waitTap = null;
    result.hidden = true;
    skipBtn.hidden = true;
    cardsEl.replaceChildren();
    cardsEl.className = "cards";
    $("confetti").replaceChildren();
    body.classList.remove("is-opening");
    const g = reduced.matches ? null : await get3d();
    if (my !== run) return;
    body.classList.toggle("has-shelf", !!g);
    body.classList.toggle("is-flat", !g); // HTML のパックは、3Dが使えないと分かってから出す（読み込み中に一瞬見えないように）
    if (!g) {
      g3?.stop();
      stage.hidden = true;
      body.style.overflow = "";
      return;
    }
    stage.hidden = false;
    stage.className = "stage is-3d is-shelf";
    body.style.overflow = "hidden";
    setTimeout(makeBack, 900); // カードの裏の絵を、パックを押す前に作っておく（書体がまだなら、束を出すときに作る）
    const id = await g.shelf(SHELF.map(({ id, theme, name, sub }) => ({ id, kind: theme, name, sub })));
    if (id == null || my !== run) return;
    audio();
    preloadSounds();
    play(id, null, true);
  }

  // kind のパックを開ける。fixed：共有 URL のパック。picked：棚から取ったパック（3Dはもう切る場面に移っている）
  async function play(kind, fixed, picked = false) {
    const p = fixed || packOf(kind, newSeed());
    body.classList.add("is-opening");
    if (reduced.matches || FX === "skip") { g3?.stop(); return open(p); }
    const my = ++run;
    skip = null;
    waitTap = null;
    stage.hidden = false;
    stage.className = `stage n1 is-dark is-3d pack-${p.amount ? "budget" : p.kind}`;
    result.hidden = true;
    skipBtn.hidden = true;
    cardsEl.replaceChildren();
    cardsEl.className = "cards";
    $("confetti").replaceChildren();
    body.style.overflow = "hidden";
    const g = await get3d();
    if (my !== run) return;
    if (!g) return open(p); // WebGL・three.js が使えなければ、平面のパックの演出
    if (!picked) {
      const look = SHELF.find((k) => k.id === p.kind);
      if (!(await g.single(look.theme, look.name, look.sub)) || my !== run) return;
    }
    // 切っているあいだに、カードの束を見えないまま置いておく（3Dの束をこの位置に重ねる）
    const s = setup(p, { via3d: true });
    setTimeout(s.fill, 450); // パックが真ん中に着いてから
    const ok = await g.cut({
      color: RC[s.top],
      n: s.n,
      high: s.top >= HIGH,
      deck: deckSpot,
      onDrawStart: tearStart,
      onDraw: tearMove,
      onDrawEnd: tearStop,
      onCut: () => { s.fill(); tearStop(); playSound("cards-pack-open-2", 0.85); buzz(20); },
      onFly: () => cardsEl.classList.remove("is-cut"), // 切る場面のために下げていた束の位置を戻す（3Dの束がここへ動く）
    });
    if (!ok || !s.alive()) return;
    reveal(s); // 同じ位置の HTML のカードに替えて、3Dを止める
    requestAnimationFrame(() => requestAnimationFrame(() => { if (s.alive()) g.stop(); }));
  }

  // 「閉じる」（棚と結果）はガチャごと閉じる。アプリの前面に重ねて開いたとき（.is-embed）は枠の nav.js が iframe を外し、
  // 単独で開いたときはグッズの一覧へ移る。Esc は、開封中・結果では棚へ戻り、棚ではガチャごと閉じる（重ねて開いたときだけ）
  const EMBED = document.documentElement.classList.contains("is-embed");
  const leave = () => {
    if (EMBED && parent !== window) parent.postMessage({ sm27: "gacha", type: "close" }, window.TT_UTIL.msgOrigin);
    else location.href = window.TT_UTIL.file ? "../index.html" : "../";
  };
  $("leave").onclick = leave;

  // ---------- 入口（3Dが使えないときの HTML のパック） ----------
  document.querySelectorAll(".pack").forEach((b) => (b.onclick = () => { audio(); play(b.dataset.kind); }));
  $("again").onclick = () => play(lastPack.kind);
  $("packs").onclick = home;
  $("close").onclick = leave;
  // 舞台を押す・横に払うと次のカードへ（めくった一番上のカードは指についてくる）。平面のパックの演出の途中なら残りをとばす
  skipBtn.onclick = () => skip?.();
  // カードの上だけが、押す・払うの当たり。カードの外では束全体が傾き、下のカードの枠が横からのぞく。
  // 外で払う（指・マウスを押したまま動かす）と、動かした向きに束を押したように傾く（上から下へ払うと上の縁、右から左は右の縁が見える）。
  // 押していないマウスは、ある位置から見た向き（右なら右の縁、下なら下の縁）。指を離す・舞台から出ると戻る
  const TILT = 44; // 最大の傾き（度）
  const SHIFT = 24; // 傾けた向きへのずれの最大（px）
  // dx・dy（-1〜1）：動かした向き。束はその向きへ少しずれる。傾きの x・y は呼ぶ側が決める
  const lean = follow(cardsEl, { "--tiltx": 0, "--tilty": 0, "--shiftx": 0, "--shifty": 0 }, 0.02);
  const tilt = (x = 0, y = 0, dx = 0, dy = 0) => lean({ "--tiltx": x, "--tilty": y, "--shiftx": dx * SHIFT, "--shifty": dy * SHIFT });
  const tiltTo = (e) => {
    if (!cardsEl.matches(".is-deck.is-live") || drag?.card) return;
    if (onDeck(e)) return tilt();
    const r = deckRect();
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    const dx = clamp((e.clientX - (r.left + r.width / 2)) / r.width);
    const dy = clamp((e.clientY - (r.top + r.height / 2)) / r.height);
    tilt(dy * TILT * 0.8, -dx * TILT, dx, dy);
  };
  let swipe = null; // カードの外で払っているところ（始めの位置）
  const swipeTo = (e) => {
    const r = deckRect();
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    const dx = clamp((e.clientX - swipe.x) / r.width);
    const dy = clamp((e.clientY - swipe.y) / r.height);
    tilt(-dy * TILT * 0.8, dx * TILT, dx, dy);
  };
  let drag = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    if (!onDeck(e)) {
      if (cardsEl.matches(".is-deck.is-live")) swipe = { x: e.clientX, y: e.clientY };
      return;
    }
    if (!waitTap) return;
    drag = { x: e.clientX, y: e.clientY, card: topCard };
    topCard?.classList.add("is-drag");
  });
  stage.addEventListener("pointermove", (e) => {
    if (swipe) return swipeTo(e);
    if (!drag?.card) return tiltTo(e);
    drag.card.style.setProperty("--gx", e.clientX - drag.x);
    drag.card.style.setProperty("--gy", e.clientY - drag.y);
  });
  const endSwipe = () => { swipe = null; tilt(); };
  stage.addEventListener("pointerleave", endSwipe);
  stage.addEventListener("pointercancel", endSwipe);
  stage.addEventListener("pointerup", (e) => { if (swipe || e.pointerType !== "mouse") endSwipe(); });
  const endDrag = (e, go) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y, d = Math.hypot(dx, dy);
    const card = drag.card;
    drag = null;
    if (card) {
      card.classList.remove("is-drag");
      if (!(go && d > 50)) { card.style.removeProperty("--gx"); card.style.removeProperty("--gy"); }
    }
    if (go && d > 50) next({ x: dx / d, y: dy / d });
    else if (go && d < 12) next();
  };
  stage.addEventListener("pointerup", (e) => endDrag(e, true));
  stage.addEventListener("pointercancel", (e) => endDrag(e, false));
  stage.addEventListener("click", (e) => { if (flatSkip && !e.target.closest("a, button")) flatSkip(); });
  addEventListener("keydown", (e) => {
    if (stage.hidden || stage.classList.contains("is-shelf")) {
      if (e.key === "Escape" && EMBED) leave();
      return;
    }
    if (e.key === "Escape") home();
    else if ((e.key === " " || e.key === "Enter") && (waitTap || flatSkip) && !e.target.closest?.("a, button")) {
      e.preventDefault();
      waitTap ? next() : flatSkip();
    }
  });

  // 共有 URL で開いたら、同じ開封をそのまま見せる（読めない引数なら入口）。
  // アドレスバーには引数を残さない（開封しても書き換えない。共有 URL は「Xにポスト」でだけ渡す）
  const shared = fromUrl();
  if (location.search) history.replaceState(null, "", location.pathname);
  if (shared) play(shared.kind, shared);
  else home();
})();
