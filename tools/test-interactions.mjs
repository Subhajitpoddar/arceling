import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9224;
const BASE = "http://127.0.0.1:8080";
const profile = path.join(os.tmpdir(), `bluebell-test-${Date.now()}`);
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
    "--window-size=390,844",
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
  if (result.exceptionDetails) {
    return { exception: result.exceptionDetails.text };
  }
  return result.result.value;
}

async function navigate(cdp, url) {
  await cdp.send("Page.navigate", { url });
  await sleep(3200);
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
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true
  });

  const results = {};

  await navigate(cdp, `${BASE}/`);
  results.menuBefore = await evaluate(cdp, `(() => {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    return { expanded: toggle.getAttribute('aria-expanded'), hidden: menu.getAttribute('aria-hidden'), open: menu.classList.contains('is-open') };
  })()`);
  await evaluate(cdp, `document.querySelector('[data-menu-toggle]').click()`);
  await sleep(600);
  results.menuAfter = await evaluate(cdp, `(() => {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    return { expanded: toggle.getAttribute('aria-expanded'), hidden: menu.getAttribute('aria-hidden'), open: menu.classList.contains('is-open'), locked: document.body.classList.contains('is-locked'), focus: document.activeElement && document.activeElement.textContent.trim().slice(0,30) };
  })()`);
  await evaluate(cdp, `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(300);
  results.menuEsc = await evaluate(cdp, `(() => {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    return { expanded: toggle.getAttribute('aria-expanded'), hidden: menu.getAttribute('aria-hidden'), open: menu.classList.contains('is-open') };
  })()`);

  await navigate(cdp, `${BASE}/projects.html`);
  results.filterBefore = await evaluate(cdp, `(() => ({
    visible: Array.from(document.querySelectorAll('[data-project-card]')).filter(c => !c.classList.contains('is-filtered')).length,
    count: document.querySelector('[data-project-visible]').textContent
  }))()`);
  await evaluate(cdp, `document.querySelector('[data-filter="Residential"]').click()`);
  await sleep(500);
  results.filterResidential = await evaluate(cdp, `(() => ({
    visible: Array.from(document.querySelectorAll('[data-project-card]')).filter(c => !c.classList.contains('is-filtered')).length,
    count: document.querySelector('[data-project-visible]').textContent,
    pressed: document.querySelector('[data-filter="Residential"]').getAttribute('aria-pressed')
  }))()`);
  await evaluate(cdp, `document.querySelector('[data-filter="Commercial"]').click()`);
  await sleep(500);
  results.filterCommercial = await evaluate(cdp, `(() => ({
    visible: Array.from(document.querySelectorAll('[data-project-card]')).filter(c => !c.classList.contains('is-filtered')).length,
    count: document.querySelector('[data-project-visible]').textContent
  }))()`);

  await navigate(cdp, `${BASE}/contact.html`);
  await evaluate(cdp, `document.querySelector('[data-contact-form]').requestSubmit()`);
  await sleep(300);
  results.invalidForm = await evaluate(cdp, `(() => ({
    errors: document.querySelectorAll('.field.has-error').length,
    messages: Array.from(document.querySelectorAll('.field-error')).map(e => e.textContent).filter(Boolean),
    invalidAttrs: document.querySelectorAll('[aria-invalid="true"]').length
  }))()`);

  await evaluate(cdp, `(() => {
    const form = document.querySelector('[data-contact-form]');
    const values = {
      name: 'Test Client',
      email: 'test@example.com',
      phone: '+91 98765 43210',
      projectType: 'Residential',
      budget: '₹25–50 lakh',
      message: 'We are renovating a three-bedroom apartment in Kolkata and would like to discuss a full interior scope.'
    };
    Object.entries(values).forEach(([name, value]) => {
      const field = form.elements[name];
      field.value = value;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    });
    form.requestSubmit();
  })()`);
  await sleep(1200);
  results.validForm = await evaluate(cdp, `(() => ({
    errors: document.querySelectorAll('.field.has-error').length,
    sent: document.querySelector('[data-contact-form]').classList.contains('is-sent'),
    statusVisible: document.querySelector('[data-form-status]').classList.contains('is-visible'),
    statusText: document.querySelector('[data-form-status]').innerText
  }))()`);

  results.console = cdp.events
    .filter((event) => ["Runtime.exceptionThrown", "Log.entryAdded", "Runtime.consoleAPICalled"].includes(event.method))
    .map((event) => ({ method: event.method, text: JSON.stringify(event.params).slice(0, 500) }));

  console.log(JSON.stringify(results, null, 2));
  cdp.close();
} finally {
  chrome.kill();
}
