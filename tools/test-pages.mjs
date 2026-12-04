import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9225;
const BASE = "http://127.0.0.1:8080";
const profile = path.join(os.tmpdir(), `bluebell-pages-${Date.now()}`);
const width = Number(process.argv[2] || 320);
const height = Number(process.argv[3] || 720);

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
      if (response.ok) return;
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
    const events = [];
    let id = 0;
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

async function evaluate(cdp, expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true
  });
  return result.result.value;
}

const pages = [
  ["/", "home"],
  ["/about.html", "about"],
  ["/projects.html", "projects"],
  ["/services.html", "services"],
  ["/journal.html", "journal"],
  ["/contact.html", "contact"],
  ["/project-details.html?id=golden-residence", "project-details"],
  ["/404.html", "404"]
];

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
    mobile: true
  });

  const results = [];
  for (const [pathName, name] of pages) {
    await cdp.send("Page.navigate", { url: BASE + pathName });
    await sleep(2600);
    const page = await evaluate(cdp, `(() => {
      const images = Array.from(document.images);
      return {
        title: document.title,
        h1: document.querySelector('h1') ? document.querySelector('h1').innerText.replace(/\\s+/g,' ').slice(0,90) : null,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        broken: images.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
        imageCount: images.length,
        navLinks: document.querySelectorAll('.primary-nav a').length,
        footer: Boolean(document.querySelector('.site-footer'))
      };
    })()`);
    results.push({ name, ...page });
  }

  const exceptions = cdp.events
    .filter((event) => ["Runtime.exceptionThrown", "Log.entryAdded"].includes(event.method))
    .map((event) => JSON.stringify(event.params).slice(0, 300));

  console.log(JSON.stringify({ width, results, exceptions }, null, 2));
  cdp.close();
} finally {
  chrome.kill();
}
