// tools/teaser/index.html を 1920x1080 / 60fps（900フレーム）で4並列レンダリングし、
// assets/bgm.wav と合成して dist/sm27app-teaser-15s.mp4 を書き出す。
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawn } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const DIST = join(ROOT, "dist");
const OUT_MP4 = join(DIST, "sm27app-teaser-15s.mp4");
const BGM_WAV = join(HERE, "assets", "bgm.wav");
const PREVIEW_DIR = join(tmpdir(), "sm27-teaser-preview");
const FRAMES_DIR = join(tmpdir(), `sm27-teaser-frames-${Date.now()}`);

const PORT = 8892;
const CDP_PORT = 9342;
const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 60;
const DURATION = 15.0;
const TOTAL_FRAMES = Math.round(FPS * DURATION); // 900 frames
const WORKERS = 4;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function chromePath() {
  const c = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
  ];
  return c.find(existsSync);
}

class CDP {
  static async connect(url) {
    const c = new CDP();
    c.ws = new WebSocket(url);
    c.id = 0;
    c.wait = new Map();
    c.ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && c.wait.has(m.id)) {
        const { ok, ng } = c.wait.get(m.id);
        c.wait.delete(m.id);
        m.error ? ng(new Error(m.error.message)) : ok(m.result);
      }
    };
    await new Promise((ok, ng) => ((c.ws.onopen = ok), (c.ws.onerror = ng)));
    return c;
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((ok, ng) => this.wait.set(id, { ok, ng }));
  }
}

mkdirSync(DIST, { recursive: true });
mkdirSync(PREVIEW_DIR, { recursive: true });
mkdirSync(FRAMES_DIR, { recursive: true });

const server = createServer((req, res) => {
  const pathname = new URL(req.url, "http://127.0.0.1").pathname;
  let file = normalize(join(HERE, decodeURIComponent(pathname)));
  if (!file.startsWith(normalize(HERE))) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end("404");
  res.writeHead(200, {
    "Content-Type": TYPES[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  res.end(readFileSync(file));
});

await new Promise((ok) => server.listen(PORT, "127.0.0.1", ok));

const profile = join(tmpdir(), `sm27-teaser-render-${Date.now()}`);
const chrome = spawn(
  chromePath(),
  [
    "--headless=new",
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--use-gl=angle",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    `--window-size=${WIDTH},${HEIGHT}`,
    "--hide-scrollbars",
    "about:blank",
  ],
  { stdio: "ignore" }
);

let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i++) {
  await sleep(200);
  wsUrl = await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)
    .then((r) => r.json())
    .then((j) => j.webSocketDebuggerUrl)
    .catch(() => null);
}
if (!wsUrl) throw new Error("Chrome CDP に接続できません");

const cdp = await CDP.connect(wsUrl);
const keyFrames = new Set([72, 210, 350, 492, 620, 720, 840]); // 1.2s, 3.5s, 5.83s, 8.2s(Wingbay), 10.33s(Goods), 12.0s(Quad+Dark), 14.0s(Finale)
const t0 = Date.now();
let doneCount = 0;

async function runWorker(workerIdx, startFrame, endFrame) {
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send(
    "Emulation.setDeviceMetricsOverride",
    { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false },
    sessionId
  );
  await cdp.send("Page.navigate", { url: `http://127.0.0.1:${PORT}/index.html?render=1` }, sessionId);
  await sleep(1000);
  await cdp.send(
    "Runtime.evaluate",
    {
      expression: `(async () => {
        await document.fonts.ready;
        const imgs = [...document.images];
        await Promise.all(imgs.map(im => im.complete ? Promise.resolve() : new Promise(r => { im.onload = im.onerror = r; })));
        return true;
      })()`,
      awaitPromise: true,
    },
    sessionId
  );
  await sleep(250);

  for (let i = startFrame; i < endFrame; i++) {
    const sec = i / FPS;
    await cdp.send(
      "Runtime.evaluate",
      { expression: `window.renderAt(${sec.toFixed(6)});`, returnByValue: false },
      sessionId
    );
    const { data } = await cdp.send(
      "Page.captureScreenshot",
      { format: "jpeg", quality: 95, fromSurface: true },
      sessionId
    );
    const buf = Buffer.from(data, "base64");
    writeFileSync(join(FRAMES_DIR, `f${String(i).padStart(4, "0")}.jpg`), buf);
    if (keyFrames.has(i)) {
      writeFileSync(join(PREVIEW_DIR, `frame-${String(i).padStart(3, "0")}.jpg`), buf);
    }
    doneCount++;
    if (doneCount % 100 === 0 || doneCount === TOTAL_FRAMES) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`rendered ${doneCount}/${TOTAL_FRAMES} frames (${elapsed}s)`);
    }
  }
  await cdp.send("Target.closeTarget", { targetId });
}

try {
  const chunk = Math.ceil(TOTAL_FRAMES / WORKERS);
  const jobs = [];
  for (let w = 0; w < WORKERS; w++) {
    const s = w * chunk;
    const e = Math.min(TOTAL_FRAMES, s + chunk);
    if (s < e) jobs.push(runWorker(w, s, e));
  }
  await Promise.all(jobs);

  console.log("encoding MP4 with ffmpeg...");
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-framerate", String(FPS),
      "-i", join(FRAMES_DIR, "f%04d.jpg"),
      "-i", BGM_WAV,
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-crf", "16",
      "-preset", "medium",
      "-c:a", "aac",
      "-b:a", "192k",
      "-shortest",
      "-movflags", "+faststart",
      OUT_MP4,
    ],
    { stdio: "inherit" }
  );

  const sizeMB = (statSync(OUT_MP4).size / (1024 * 1024)).toFixed(2);
  console.log(`DONE: ${OUT_MP4} (${sizeMB} MB)`);
  console.log(`PREVIEWS: ${PREVIEW_DIR}`);
} finally {
  chrome.kill();
  server.close();
  rmSync(FRAMES_DIR, { recursive: true, force: true });
}
