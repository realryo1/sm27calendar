// website/ をローカル配信し、ティザー用のアプリ実画面（カレンダー・マップ・グッズ）を
// ライトモード・スマホ高解像度（390x844 @2x = 780x1688）で撮影する。
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const WEB = join(ROOT, "website");
const ASSETS = join(HERE, "assets");
const PORT = 8891;
const CDP_PORT = 9341;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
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

mkdirSync(ASSETS, { recursive: true });

const server = createServer((req, res) => {
  const pathname = new URL(req.url, "http://127.0.0.1").pathname;
  let file = normalize(join(WEB, decodeURIComponent(pathname)));
  if (!file.startsWith(normalize(WEB))) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end("404");
  res.writeHead(200, {
    "Content-Type": TYPES[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  res.end(readFileSync(file));
});

await new Promise((ok) => server.listen(PORT, "127.0.0.1", ok));

const profile = join(tmpdir(), `sm27-teaser-cap-${Date.now()}`);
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

async function snap(url, filename, waitMs = 3000, afterLoad = null, scheme = "light") {
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: scheme }] }, sessionId);
  await cdp.send(
    "Emulation.setDeviceMetricsOverride",
    { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
    sessionId
  );
  await cdp.send("Page.navigate", { url }, sessionId);
  await sleep(waitMs);
  if (afterLoad) {
    await afterLoad(sessionId);
    await sleep(800);
  }
  // インストール案内バナーが出ている場合は閉じてクリーンな実画面にする
  await cdp.send(
    "Runtime.evaluate",
    {
      expression: `(() => {
        document.querySelectorAll('.pwa-banner, .install-banner, [class*="install"]').forEach(el => {
          const btn = el.querySelector('button[aria-label*="閉"], button.close, [data-close]');
          if (btn) btn.click();
          else if (el.textContent && el.textContent.includes('アプリとしてインストール')) el.style.display = 'none';
        });
      })()`,
    },
    sessionId
  );
  await sleep(300);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png" }, sessionId);
  writeFileSync(join(ASSETS, filename), Buffer.from(data, "base64"));
  console.log(`saved: ${filename}`);
  await cdp.send("Target.closeTarget", { targetId });
}

const openWingbay = async (sessionId) => {
  await cdp.send(
    "Runtime.evaluate",
    {
      expression: `(() => {
        const ifr = document.querySelector('.app-view.is-open iframe[src*="/map/"]') || document.querySelector('iframe[src*="/map/"]');
        const doc = ifr && ifr.contentDocument;
        if (!doc) return false;
        const btn = [...doc.querySelectorAll('#floors [data-floor]')].find(b => b.dataset.floor !== 'osm');
        if (btn) { btn.click(); return btn.dataset.floor; }
        return false;
      })()`,
    },
    sessionId
  );
};

try {
  const onlyDark = process.argv.includes("--dark-only");
  if (!onlyDark) {
    await snap(`http://127.0.0.1:${PORT}/?at=2027-02-06T12:00`, "screen-calendar.png", 3000, null, "light");
    await snap(`http://127.0.0.1:${PORT}/?view=map&at=2027-02-06T12:00`, "screen-map.png", 5500, null, "light");
    await snap(`http://127.0.0.1:${PORT}/?view=map`, "screen-wingbay.png", 3500, openWingbay, "light");
    await snap(`http://127.0.0.1:${PORT}/?view=goods`, "screen-goods.png", 3000, null, "light");
  }
  await snap(`http://127.0.0.1:${PORT}/?at=2027-02-06T12:00`, "screen-calendar-dark.png", 3000, null, "dark");
  await snap(`http://127.0.0.1:${PORT}/?view=map&at=2027-02-06T12:00`, "screen-map-dark.png", 5500, null, "dark");
  await snap(`http://127.0.0.1:${PORT}/?view=map`, "screen-wingbay-dark.png", 3500, openWingbay, "dark");
  await snap(`http://127.0.0.1:${PORT}/?view=goods`, "screen-goods-dark.png", 3000, null, "dark");
} finally {
  chrome.kill();
  server.close();
}
