// Meridian – Testbot-Treiber
//
// Spielt automatische Partien in Headless-Chrome (mehrere parallel) und fasst die Ergebnisse zusammen.
//
// Aufruf:  node tools/run-bot.mjs '<JSON-Liste von Partien>' [parallel] [ausgabe.json]
// Beispiel:
//   node tools/run-bot.mjs '[{"goal":"klassisch","scn":"fluss","style":"baumeister","diff":1,"nbn":2,"seed":1}]' 2 /tmp/bot.json
//
// Felder einer Partie (alle optional): scn (zufall|fluss|berg|kueste), goal (klassisch|wohlstand|wissen|wehr|kultur|
// harmonie|hegemonie|frei), diff (0 leicht, 1 normal, 2 schwer), nbn (Nachbarn 0..4), mood (0 gemischt, 1 friedlich,
// 2 kriegerisch), nbs (0 schwach, 1 normal, 2 stark), style (baumeister|haendler|gelehrter|festung|kultur|diplomat|zufall),
// maxTurns, hist (Abstand der Verlaufsmesspunkte), seed (Zufallsstartwert; die Partie ist damit NICHT vollständig
// reproduzierbar, weil das Spiel auch Zeitwerte nutzt), export (Dateipfad: Endstand als Spielstand-Export speichern).
//
// Umgebung: CHROME_PATH (Standard: google-chrome). Benötigt puppeteer-core (npm install).
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import puppeteer from 'puppeteer-core';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SITE = ROOT; // flaches Layout: Web-Dateien liegen in der Repo-Wurzel
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.wav': 'audio/wav' };
const CHROME = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Chrome/Chromium nicht gefunden. Pfad per CHROME_PATH angeben.'); process.exit(2); }
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(SITE, path.normalize(p).replace(/^(\.\.[/\\])+/, ''));
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const url = 'http://127.0.0.1:' + srv.address().port + '/';
const botSrc = fs.readFileSync(path.join(ROOT, 'tools', 'bot.js'), 'utf8');
const runs = JSON.parse(process.argv[2] || '[]'), par = +(process.argv[3] || 4), out = process.argv[4] || '/tmp/bot_out.json';
if (!runs.length) { console.error('Keine Partien angegeben (siehe Kopfkommentar).'); process.exit(2); }
const br = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'], headless: true });
const res = []; let next = 0;
async function worker() {
  const pg = await br.newPage(); await pg.setViewport({ width: 420, height: 860 });
  const errs = []; pg.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message)); pg.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  while (next < runs.length) {
    const i = next++, cfg = runs[i];
    await pg.goto(url, { waitUntil: 'load' }); await new Promise((r) => setTimeout(r, 300)); await pg.evaluate(botSrc);
    const t0 = Date.now(); let r;
    try { r = await pg.evaluate((c) => Bot.run(c), cfg); } catch (e) { r = { cfg, crash: String(e.message).slice(0, 300) }; }
    if (cfg.export && !r.crash) { try { fs.writeFileSync(cfg.export, await pg.evaluate(() => { S.won = 0; return Sys.exportText(); })); } catch (e) { r.exportError = String(e.message); } }
    r.sec = Math.round((Date.now() - t0) / 100) / 10; r.pageErrors = errs.splice(0);
    res.push(r);
    const s = r.crash ? 'ABSTURZ ' + r.crash : (r.won ? 'SIEG' : r.lost ? 'VERLOREN(' + r.lost + ')' : 'ZEIT') + ' P' + r.turn + ' pop' + r.pop + ' st' + r.stage + ' tech' + r.tech + ' ' + r.sec + 's';
    console.log(String(i).padStart(3), String(cfg.goal).padEnd(10), String(cfg.scn).padEnd(7), String(cfg.style).padEnd(10), 'd' + cfg.diff, s, (r.stat && r.stat.err.length) ? 'FEHLER×' + r.stat.err.length : '', r.pageErrors.length ? 'SEITENFEHLER' : '');
  }
  await pg.close();
}
await Promise.all(Array.from({ length: par }, () => worker()));
fs.writeFileSync(out, JSON.stringify(res, null, 1));
const won = res.filter((r) => r.won).length, lost = res.filter((r) => r.lost).length;
console.log(`\n${res.length} Partien: ${won} Siege, ${lost} Niederlagen, ${res.length - won - lost} ohne Entscheidung → ${out}`);
await br.close(); srv.close();
