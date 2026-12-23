// Знімає рамку .device кожного вайрфрейму з wireframes/_previews.js у wireframes/_previews/<ім'я>.png,
// інший випадок сторінки (адреса з #id) — у <ім'я>--<id>.png.
// Запуск з кореня репо: node wireframes/_previews/shoot.mjs
// Лише деякі сторінки: node wireframes/_previews/shoot.mjs tags action-loading
// Потрібні лише Node 22+ і Google Chrome, без npm-пакетів: Chrome керуємо через DevTools Protocol.
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const CHROME = process.env.CHROME ||
  (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, "wireframes/_previews.js"), "utf8"), sandbox);
const pages = [...new Set(sandbox.window.WIREFRAME_PREVIEWS.nodes.map(n => n.page))]
  .filter(p => process.argv.length < 3 || process.argv.slice(2).some(a => basename(p).startsWith(a)));

const profile = mkdtempSync(join(tmpdir(), "hb-shoot-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"]);
const wsUrl = await new Promise((ok, fail) => {
  let log = "";
  chrome.stderr.on("data", d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  chrome.on("exit", () => fail(new Error("Chrome не запустився:\n" + log)));
});

const ws = new WebSocket(wsUrl);
await new Promise(ok => ws.addEventListener("open", ok));
let id = 0; const wait = new Map(), events = [];
ws.addEventListener("message", ({ data }) => {
  const m = JSON.parse(data);
  if (m.id && wait.has(m.id)) { const [ok, fail] = wait.get(m.id); wait.delete(m.id); m.error ? fail(new Error(m.error.message)) : ok(m.result); }
  else events.forEach(f => f(m));
});
const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
  wait.set(++id, [ok, fail]); ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const loaded = sessionId => new Promise(ok => {
  const f = m => { if (m.sessionId === sessionId && m.method === "Page.loadEventFired") { events.splice(events.indexOf(f), 1); ok(); } };
  events.push(f);
});

try {
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Page.enable", {}, sessionId);
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 2400, deviceScaleFactor: 2, mobile: false }, sessionId);
  for (const page of pages) {
    const [file, view] = page.split("#");
    // Через about:blank: перехід між #id тієї самої сторінки не дає події load.
    for (const url of ["about:blank", pathToFileURL(join(root, file)).href + (view ? "#" + view : "")]) {
      const done = loaded(sessionId);
      await send("Page.navigate", { url }, sessionId);
      await done;
    }
    const { result } = await send("Runtime.evaluate", {
      expression: `new Promise(r => requestAnimationFrame(() => { const b = document.querySelector('.device').getBoundingClientRect();
        r(JSON.stringify({ x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height })); }))`,
      awaitPromise: true, returnByValue: true
    }, sessionId);
    const clip = { ...JSON.parse(result.value), scale: 1 };
    const { data } = await send("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: true }, sessionId);
    const out = join(here, basename(file, ".html") + (view ? "--" + view : "") + ".png");
    writeFileSync(out, Buffer.from(data, "base64"));
    console.log("✓", page, "→", out.slice(root.length + 1));
  }
} finally {
  ws.close(); chrome.kill(); setTimeout(() => rmSync(profile, { recursive: true, force: true }), 500);
}
