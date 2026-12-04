import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9223;
const url = process.argv[2] || "http://127.0.0.1:8080/";
const width = Number(process.argv[3] || 1440);
const height = Number(process.argv[4] || 1000);
const output = process.argv[5] || path.join(os.tmpdir(), "bluebell-audit.png");
const scrollY = Number(process.argv[6] || 0);
const clickSelector = process.argv[7] || "";
const profile = path.join(os.tmpdir(), `bluebell-cdp-${Date.now()}`);

mkdirSync(profile, { recursive: true });

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDebugger() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (response.ok) return await response.json();
    } catch {
      // not ready
    }
    await sleep(150);
  }
  throw new Error("Chrome debugger did not start");
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    let id = 0;
    const events = [];
    ws.addEventListener("open", () => {
      resolve({
        events,
        send(method, params = {}) {
          return new Promise((res, rej) => {
            id += 1;
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          ws.close();
        }
      });
    });
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const item = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) item.rej(new Error(JSON.stringify(message.error)));
        else item.res(message.result);
      } else if (message.method) {
        events.push(message);
      }
    });
    ws.addEventListener("error", reject);
  });
}

try {
  await waitForDebugger();
  const targetResponse = await fetch(
    `http://127.0.0.1:${PORT}/json/new?${encodeURIComponent("about:blank")}`,
    { method: "PUT" }
  );
  const target = await targetResponse.json();
  const cdp = await connect(target.webSocketDebuggerUrl);

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Log.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700
  });
  if (process.env.REDUCE) {
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }]
    });
  }
  if (process.env.NOJS) {
    await cdp.send("Emulation.setScriptExecutionDisabled", { value: true });
  }
  if (process.env.BLOCKCDN) {
    await cdp.send("Network.enable");
    await cdp.send("Network.setBlockedURLs", { urls: ["*cdn.jsdelivr.net*"] });
  }
  await cdp.send("Page.navigate", { url });
  await sleep(4500);

  if (scrollY > 0) {
    await cdp.send("Runtime.evaluate", {
      expression: `document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, ${scrollY});`,
      returnByValue: true
    });
    await sleep(1600);
  }

  if (clickSelector) {
    await cdp.send("Runtime.evaluate", {
      expression: `(() => { const el = document.querySelector(${JSON.stringify(clickSelector)}); if (el) el.click(); return Boolean(el); })()`,
      returnByValue: true
    });
    await sleep(650);
  }

  const evaluation = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const span = document.querySelector('.hero-title .line > span');
      const hero = document.querySelector('.hero');
      const images = Array.from(document.images);
      const sections = Array.from(document.querySelectorAll('main section')).map(s => ({
        class: s.className,
        top: Math.round(s.getBoundingClientRect().top + window.scrollY),
        height: Math.round(s.getBoundingClientRect().height)
      }));
      return {
        title: document.title,
        gsap: Boolean(window.gsap),
        scrollTrigger: Boolean(window.ScrollTrigger),
        heroSpanTransform: span ? getComputedStyle(span).transform : null,
        heroSpanOpacity: span ? getComputedStyle(span).opacity : null,
        scrollY: window.scrollY,
        viewport: { w: innerWidth, h: innerHeight },
        body: { scrollWidth: document.body.scrollWidth, clientWidth: document.body.clientWidth, scrollHeight: document.body.scrollHeight },
        images: { total: images.length, complete: images.filter(i => i.complete && i.naturalWidth > 0).length, broken: images.filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src) },
        sections,
        fonts: document.fonts.status,
        rootClass: document.documentElement.className
      };
    })()`,
    returnByValue: true
  });

  const screenshot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false
  });
  writeFileSync(output, Buffer.from(screenshot.data, "base64"));

  const messages = cdp.events
    .filter((event) => ["Runtime.exceptionThrown", "Log.entryAdded", "Runtime.consoleAPICalled"].includes(event.method))
    .map((event) => ({ method: event.method, params: event.params }));

  console.log(JSON.stringify({ evaluation: evaluation.result.value, messages, screenshot: output }, null, 2));
  cdp.close();
} finally {
  chrome.kill();
}
