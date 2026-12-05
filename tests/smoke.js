// Smoke test: opens the app in a headless browser and exercises the main screens.
//   npm install && npx playwright install chromium && npm test
const { chromium } = require("playwright");
const fs = require("fs");
const http = require("http");
const path = require("path");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".mp3": "audio/mpeg" };

function serve() {
  return http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" }); res.end(data);
    });
  }).listen(0);
}

(async () => {
  let checks = 0;
  const ok = (cond, msg) => { assert.ok(cond, msg); checks++; console.log("ok  " + msg); };

  // 1. Every sentence has audio, in both speeds, and every sprite file exists
  const clips = JSON.parse(fs.readFileSync(path.join(root, "tools/audio/clips.json"), "utf8"));
  for (const dir of ["audio", "audio/slow"]) {
    const index = JSON.parse(fs.readFileSync(path.join(root, dir, "index.json"), "utf8"));
    const missing = clips.filter((c) => !index[c.key]);
    const sprites = [...new Set(Object.values(index).map((e) => e[0]))];
    ok(missing.length === 0, `${dir}: all ${clips.length} sentences have audio`);
    ok(sprites.every((s) => fs.existsSync(path.join(root, dir, s))), `${dir}: ${sprites.length} sprite files exist`);
  }

  // 2. The app
  const server = serve();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 900 }, acceptDownloads: true });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/three.min.js", (r) => r.fulfill({ body: "", contentType: "text/javascript" }));
  await page.goto(`http://localhost:${server.address().port}/index.html`);

  ok((await page.locator(".hcard").count()) === 4, "home shows 4 cards");
  await page.click("[data-go=verbs]");
  await page.click("#vtabs .tab >> nth=1");
  await page.evaluate(() => { cur = V.findIndex((v) => v.b === "go"); tableRender(); });
  const cells = page.locator("#tblBody input");   // 5 columns: present, continuous, past, participle, future
  await cells.nth(10).fill("goes");               // he / she / it, present
  await cells.nth(11).fill("is going");           // continuous
  await cells.nth(12).fill("wented");             // past (wrong on purpose)
  await cells.nth(13).fill("gone");               // participle
  await cells.nth(14).fill("he's going to go");   // future
  await page.click("#tblCheck");
  const state = await page.evaluate(() => [...document.querySelectorAll("#tblBody input")].map((i, k) => (i.value ? `${k}:${i.classList.contains("ok") ? "ok" : "bad"}` : null)).filter(Boolean).join(" "));
  ok(state === "10:ok 11:ok 12:bad 13:ok 14:ok", `table marks only what was filled in (${state})`);

  await page.click("#back"); await page.click("[data-go=gram]"); await page.click("[data-go=mod]");
  for (let i = 0; i < 8 && !(await page.locator("#mod-next:not([hidden])").count()); i++) {
    await page.locator("#mod-opts .opt:not([disabled])").first().click();
  }
  ok(await page.locator("#mod-next:not([hidden])").count() === 1, "modals quiz accepts a correct answer");

  await page.click("#back"); await page.click("#back"); await page.click("#print"); await page.click("#ws-gen");
  ok((await page.textContent("#paper")).length > 1000, "printable worksheet is generated");
  const [download] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.click("#ws-pdf")]);
  const pdf = fs.readFileSync(await download.path());
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  ok(pdf.slice(0, 5).toString() === "%PDF-" && pages >= 2 && /\.pdf$/.test(download.suggestedFilename()), `worksheet downloads as a PDF (${pages} pages)`);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no horizontal scroll on a phone");
  ok(errors.length === 0, "no JavaScript errors" + (errors.length ? ": " + errors.join(" | ") : ""));

  await browser.close(); server.close();
  console.log(`\n${checks} checks passed`);
})().catch((e) => { console.error("\nFAILED:", e.message); process.exit(1); });
