// Lists every sentence a speaker button can say, by running the app's own code, and
// adds the ones missing from clips.json (existing clips keep their position, so already
// generated audio stays valid).
//
//   node tools/audio/enumerate_sentences.js
//
// Needs: npm install playwright && npx playwright install chromium
const { chromium } = require("playwright");
const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.resolve(__dirname, "../..");
const clipsFile = path.join(__dirname, "clips.json");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".mp3": "audio/mpeg" };

(async () => {
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" }); res.end(data);
    });
  }).listen(0);
  const port = server.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route("**/three.min.js", (r) => r.fulfill({ body: "", contentType: "text/javascript" }));
  await page.goto(`http://localhost:${port}/index.html`);

  const texts = await page.evaluate(() => {
    const out = new Set();
    // Verbs: statements, questions and short answers for every verb
    for (let i = 0; i < V.length; i++) {
      cur = i;
      for (const k of ["you", "he", "she", "they"]) for (const yes of [true, false]) {
        ex = { s: SUBJ[k], yes }; render();
        document.querySelectorAll("#lines .line .text").forEach((t) => out.add(t.dataset.say || lineText(t)));
        out.add($("sayVerb").dataset.say);
      }
    }
    // Do / does / would / can
    const pools = { do: V, would: V.filter((v) => !v.st), can: V.filter((v) => !v.st) };
    ["do", "would", "can"].forEach((t) => {
      for (const s of ["you", "he", "she", "they"]) pools[t].forEach((v) => {
        aux = { t, s, v: v.b, o: v.o, key: "" }; auxRender();
        document.querySelectorAll("#aux-lines .line .text").forEach((x) => out.add(lineText(x)));
      });
    });
    AUX_CUR.forEach((c) => { aux = Object.assign({ key: "" }, c); auxRender(); document.querySelectorAll("#aux-lines .line .text").forEach((x) => out.add(lineText(x))); });
    // Question words, prepositions and weather
    WH.forEach((it) => out.add(SPEAK.wh(it, it.w)));
    const objs = [["box", "bucket", "pot"], SOLK, ["table", "bench", "bed"], SOLK.map((n) => "two " + PL[n]), SOLK, SOLK, SOLK, ["fence", "hedge", "pool"], ["fence", "hedge", "pool"], SOLK, SOLK, ["shelf", "lamp", "umbrella"], ["wall", "hurdle", "bush"], ["house", "tree", "building"]];
    PREP.forEach((it, i) => it.ok.forEach((v) => objs[i].forEach((o) => out.add(SPEAK.prep({ obj: o }, v)))));
    WXW.forEach((x) => out.add(SPEAK.wx(null, x[0])));
    // Paragraphs, future, modals and quantities
    PARA.forEach((x) => out.add(parPlain(x.text)));
    for (const t of ["going", "will"]) for (const q of ["you", "he", "she", "they"]) for (const v of FUTV) {
      fut = { t, v: v.b, q, key: "" }; futRender();
      document.querySelectorAll("#fut-lines .line .text").forEach((x) => out.add(lineText(x)));
    }
    MODAL.forEach((it) => it.ok.forEach((v) => out.add(SPEAK.mod(it, v))));
    QTY.forEach((it) => it.ok.forEach((v) => out.add(SPEAK.qty(it, v))));
    return { texts: [...out], keys: [...out].map(ttsKey) };
  });

  const clips = fs.existsSync(clipsFile) ? JSON.parse(fs.readFileSync(clipsFile, "utf8")) : [];
  const have = new Set(clips.map((c) => c.key));
  let added = 0;
  texts.texts.forEach((t, i) => {
    const key = texts.keys[i];
    if (!key || have.has(key)) return;
    have.add(key);
    let s = t.trim(); s = s[0].toUpperCase() + s.slice(1);
    if (!/[.?!]$/.test(s)) s += ".";
    clips.push({ key, text: s }); added++;
  });
  fs.writeFileSync(clipsFile, JSON.stringify(clips));
  console.log(`${clips.length} sentences in clips.json (${added} new)`);
  await browser.close(); server.close();
})();
