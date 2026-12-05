// Navigation crash test (see CLAUDE.md "Known issues").
// Usage: npm run build && npx next start -p 3201, then: node scripts/navtest.mjs [baseUrl]
// Drives headless Edge over CDP: pins the roles section on home, client-navigates away and back, prints any JS errors.
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const base = process.argv[2] || "http://localhost:3201";
const p = spawn(EDGE, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9333", "--user-data-dir=" + join(tmpdir(), "qs-edge-cdp"), "--window-size=1440,900", "about:blank"]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets; for (let i = 0; i < 40; i++) { try { targets = await (await fetch("http://127.0.0.1:9333/json")).json(); break; } catch { await sleep(250); } }
const t = targets.find((x) => x.type === "page");
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = {}; const errors = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data);
  if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; }
  if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") errors.push("console.error: " + d.params.args.map((a) => a.value || a.description).join(" ").slice(0, 300));
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send("Runtime.enable");
const run = async (label, from, linkSel) => {
  await send("Page.navigate", { url: base + from }); await sleep(2500);
  await ev(`(async()=>{const s=document.getElementById('roles');window.scrollTo(0,s.getBoundingClientRect().top+scrollY+400);await new Promise(r=>setTimeout(r,800));})()`);
  const pinned = await ev(`!!document.querySelector('.pin-spacer #roles')`);
  await ev(`document.querySelector('${linkSel}').click()`); await sleep(2500);
  const where = await ev("location.pathname"); const h1 = await ev("document.querySelector('h1')?.textContent");
  await ev("history.back()"); await sleep(2500);
  const back = await ev("location.pathname + ' roles=' + !!document.getElementById('roles')");
  console.log(label, { pinnedBeforeNav: pinned, navigatedTo: where, h1, afterBack: back });
};
await run("home -> pricing (nav link)", "/", 'header a[href="/pricing"]');
await run("home -> features (nav link)", "/", 'header a[href="/features"]');
await run("home -> about (footer link)", "/", 'footer a[href="/about"]');
console.log("errors:", errors.length ? errors : "none");
ws.close(); p.kill();
