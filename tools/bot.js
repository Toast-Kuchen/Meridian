'use strict';
// MERIDIAN – Testbot. Wird in die laufende Seite eingespielt (page.evaluate) und spielt eine komplette Partie
// mit einer von mehreren Strategien durch. Zweck: Erreichbarkeit der Siegpfade, Gleichgewicht, Ausnutzbarkeit.
// Der Bot nutzt nur die Funktionen des Spiels (Kosten, Regeln, Zugende); er schummelt nicht an Ressourcen.
window.Bot = (function () {
  const Bot = { stat: null, cfg: null };
  const rnd = a => a[Math.random() * a.length | 0], done = id => S.bld.filter(b => b.id === id && !b.t).length, tot = id => S.bld.filter(b => b.id === id).length;
  const hallB = () => S.bld.find(b => b.id === 'hall');
  const okB = id => B[id] && B[id].st <= S.stage && !Sys.locked(id);
  const aff = c => Object.keys(c).every(k => S.res[k] >= c[k]);
  const err = (w, e) => { Bot.stat.err.push(w + ': ' + (e && e.message || e)); };

  // ---- Stile: Gewichte ----
  const STYLES = {
    baumeister: { def: 1, eco: 1.2, know: .8, trade: .6, cult: .6, dip: 1, war: 0 },
    festung: { def: 2, eco: .9, know: .4, trade: .3, cult: .3, dip: 0, war: 0 },
    haendler: { def: .8, eco: 1, know: .5, trade: 2, cult: .5, dip: 1, war: 0 },
    gelehrter: { def: .9, eco: .9, know: 2, trade: .4, cult: .5, dip: 1, war: 0 },
    kultur: { def: .8, eco: .9, know: .6, trade: .5, cult: 2, dip: 1, war: 0 },
    diplomat: { def: .6, eco: 1, know: .6, trade: .8, cult: .6, dip: 2, war: 0 },
    kriegsherr: { def: 1.6, eco: 1, know: .4, trade: .3, cult: .2, dip: 0, war: 1 },
    zufall: { def: 1, eco: 1, know: 1, trade: 1, cult: 1, dip: 1, war: 0 },
  };
  Bot.STYLES = Object.keys(STYLES);

  // ---- Vorhersage: ein Spielschritt im stillen Modus auf einer Kopie ----
  function fc() { const c = JSON.parse(JSON.stringify(S)), r0 = Object.assign({}, S.res); step(c, true); const d = {}; for (const k of R) d[k] = c.res[k] - r0[k]; return d; }

  // ---- Strassen und Bauplatz ----
  const lat = (x, y) => y % 5 === 0 || x % 12 === 0;
  const adjNet = (x, y, C) => { for (const [a, c] of D4) { const X = x + a, Y = y + c; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const o = at(X, Y); if (o && ((o.id === 'road' && C.roads.has(Y * N + X)) || isR(o))) return 1; } return 0; };
  const free = (id, x, y) => { const w = why(id, x, y); return !w || /^Zu wenig/.test(w); };
  // Strasse zum Bauplatz: kuerzester Weg (Dijkstra) vom Netz zu einem Feld neben dem Platz; Lattice-Felder sind billiger.
  function route(sp, z, maxLen) {
    const C = net(S), rc = Sys.cost('road'), D = new Float64Array(N * N).fill(1e9), prev = new Int32Array(N * N).fill(-1), done_ = new Uint8Array(N * N), H = [];
    const push = (d, k) => { H.push([d, k]); let i = H.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } };
    const pop = () => { const r = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break; [H[i], H[c]] = [H[c], H[i]]; i = c; } } return r; };
    const isFree = (x, y) => x >= 0 && y >= 0 && x < N && y < N && S.zones[zoneOf(x, y)] && !S.map[y * N + x] && !at(x, y) && free('road', x, y);
    const inFoot = (x, y) => x >= sp[0] && x < sp[0] + z && y >= sp[1] && y < sp[1] + z;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (isFree(x, y) && !inFoot(x, y) && adjNet(x, y, C)) { const k = y * N + x; D[k] = lat(x, y) ? 1 : 3; push(D[k], k); }
    let goal = -1; 
    while (H.length) {
      const [d, k] = pop(); if (done_[k]) continue; done_[k] = 1; const x = k % N, y = k / N | 0;
      for (const [a2, b2] of D4) { const X = x + a2, Y = y + b2; if (inFoot(X, Y)) { goal = k; break; } }
      if (goal >= 0) break;
      for (const [a2, b2] of D4) { const X = x + a2, Y = y + b2; if (!isFree(X, Y) || inFoot(X, Y)) continue; const K = Y * N + X, nd = d + (lat(X, Y) ? 1 : 3); if (nd < D[K]) { D[K] = nd; prev[K] = k; push(nd, K); } }
    }
    if (goal < 0) return 0; const path = []; for (let k = goal; k >= 0; k = prev[k]) path.push(k);
    if (path.length > (maxLen || 30)) return 0; let n = 0;
    for (const k of path.reverse()) { if (!aff(rc)) break; const x = k % N, y = k / N | 0; for (const q in rc) S.res[q] -= rc[q]; S.bld.push({ id: 'road', x, y, t: 0 }); n++; }
    idx(); return n;
  }
  function conn(x, y, z, C) { for (let j = 0; j < z; j++) for (let i = 0; i < z; i++) for (const [a, c] of D4) { const X = x + i + a, Y = y + j + c; if (X < 0 || Y < 0 || X >= N || Y >= N || (X >= x && X < x + z && Y >= y && Y < y + z)) continue; const o = at(X, Y); if (o && ((o.id === 'road' && C.roads.has(Y * N + X)) || isR(o))) return 1; } return 0; }
  const inBlock = (x, y, z) => { for (let j = 0; j < z; j++) for (let i = 0; i < z; i++) if (lat(x + i, y + j)) return 0; return z === 2 ? (y % 5 === 1 || y % 5 === 3) : 1; };
  function resTgt(id) { const d = B[id]; if (!d.need) return null; const h = hallB(); let best = null, bd = 1e9; for (let i = 0; i < N * N; i++) { if (S.map[i] !== d.need || !(S.rs[i] > 0)) continue; const x = i % N, y = i / N | 0; if (!S.zones[zoneOf(x, y)]) continue; const dd = Math.abs(x - h.x) + Math.abs(y - h.y); if (dd < bd) { bd = dd; best = [x, y]; } } return best; }
  function findSpot(id, t, anyConn) {
    const d = B[id], z = szd(d), C = net(S), h = hallB(), T = t ? (t.x !== undefined ? [t.x, t.y] : t) : [h.x, h.y]; let best = null, bs = 1e9, best2 = null, bs2 = 1e9;
    for (let y = 0; y < N - z + 1; y++) for (let x = 0; x < N - z + 1; x++) {
      if (!S.zones[zoneOf(x, y)] || !free(id, x, y) || (!anyConn && !conn(x, y, z, C))) continue;
      const sc = Math.abs(x - T[0]) + Math.abs(y - T[1]) + Math.random() * 2;
      if (id === 'road' || id === 'wall' || inBlock(x, y, z)) { if (sc < bs) { bs = sc; best = [x, y]; } } else if (sc < bs2) { bs2 = sc; best2 = [x, y]; }
    }
    return best || best2;
  }
  function topUp(c) {
    for (const k of ['wood', 'stone', 'tools', 'food']) {
      if (!c[k] || S.res[k] >= c[k]) continue; let g = 8;
      while (S.res[k] < c[k] && g-- > 0 && S.res.coins >= buyP(k) + (c.coins || 0) + 15) trade(k, 0);
    }
  }
  function place(id, t, rsv) {
    const F = r => { Bot.lastFail = r; const k = id + ':' + r; Bot.stat.fail[k] = (Bot.stat.fail[k] || 0) + 1; return false; };
    if (!okB(id)) return F('gesperrt'); const c = Sys.cost(id); topUp(c); if (!aff(c) || S.res.coins < (c.coins || 0) + (rsv || 0)) return F('Mittel');
    if (!t) t = resTgt(id);
    let sp = findSpot(id, t); if (!sp) { const s2 = findSpot(id, t, 1); if (s2) { route(s2, szd(B[id])); sp = findSpot(id, t); } }
    if (!sp && ROOMY.has(id) && makeRoom()) { sp = findSpot(id, t); if (!sp) { const s2 = findSpot(id, t, 1); if (s2) { route(s2, szd(B[id])); sp = findSpot(id, t); } } }
    if (!sp) return F('Platz');
    if (why(id, sp[0], sp[1]) && !/^Zu wenig/.test(why(id, sp[0], sp[1]))) return F('why');
    for (const k in c) S.res[k] -= c[k]; S.bld.push({ id, x: sp[0], y: sp[1], t: Sys.btime(id) }); idx(); Bot.stat.built[id] = (Bot.stat.built[id] || 0) + 1; return true;
  }
  const houses = () => S.bld.filter(b => B[b.id].home && !b.t);
  // Platz schaffen: ueberfluessige Gebaeude abreissen (Schulen nach Abschluss der Forschung, Waelle, ueberzaehlige Bauern ...)
  const ROOMY = new Set(['house', 'tenement', 'market', 'inn', 'well', 'hosp', 'chapel', 'bath', 'kontor', 'mint', 'library', 'univ', 'castle', 'cathedral', 'theater', 'barracks', 'smelter', 'mine', 'weaver', 'brewery', 'store']);
  function makeRoom() {
    const f = Bot.f || {}, allT = Object.keys(S.tk || {}).length >= TECHN, pick = [];
    const by = id => S.bld.filter(b => b.id === id && !b.t);
    if (by('school').length > 2 && (allT || S.res.know > 600)) pick.push(...by('school').slice(2));
    if (by('wall').length) pick.push(by('wall')[0]);
    if (by('farm').length > 3 && f.food > 8 + S.pop * .35 && S.res.food > S.pop * 8) pick.push(by('farm')[0]);
    if (by('sheep').length > 1 && S.res.wool > 150) pick.push(by('sheep')[0]);
    if (by('wood').length > 3 && S.res.wood > 250) pick.push(by('wood')[0]);
    if (by('guard').length > 4 && dfn(S) > rstr(S) * 2.5) pick.push(by('guard')[0]);
    if (by('tower').length > 2) pick.push(by('tower')[0]);
    if (by('smith').length > 1) pick.push(by('smith')[0]);
    if (!pick.length) return 0; demolish(pick[0]); Bot.stat.room++; return 1;
  }

  // ---- Gebiete ----
  function expand() {
    const nz = S.zones.filter(Boolean).length; if (nz >= 9) return;
    const cand = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => !S.zones[i] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = i % 3 + a, Y = (i / 3 | 0) + b; return X >= 0 && X < 3 && Y >= 0 && Y < 3 && S.zones[Y * 3 + X]; }));
    if (!cand.length) return;
    cand.sort((a, b) => (a === S.cz) - (b === S.cz));
    for (const i of cand) {
      if (S.exp[i]) { let z = zinfo(i); if (/^Zu wenig (Holz|Stein)/.test(z.w)) { topUp(z.c); z = zinfo(i); } if (!z.w && aff(z.c)) { buyZone(i); Bot.stat.zones++; return; } }
      else if (scoutable(i) && S.res.coins >= 40 && S.res.food >= 8) { scoutZone(i); return; }
    }
  }

  // ---- Technologie ----
  const TORD = { wissen: ['agri1', 'craft1', 'civic1', 'agri2', 'craft2', 'civic2', 'agri3', 'craft3', 'civic3', 'agri4', 'craft4', 'civic4'], wehr: ['craft1', 'civic1', 'civic2', 'civic3', 'agri1', 'craft2', 'agri2', 'craft3', 'agri3', 'craft4', 'agri4', 'civic4'], wohlstand: ['agri1', 'civic1', 'civic2', 'craft1', 'craft2', 'agri2', 'craft3', 'craft4', 'agri3', 'civic3', 'agri4', 'civic4'], kultur: ['agri1', 'civic1', 'craft1', 'craft2', 'agri2', 'civic2', 'agri3', 'craft3', 'civic3', 'agri4', 'craft4', 'civic4'], def: ['agri1', 'craft1', 'civic1', 'craft2', 'agri2', 'civic2', 'agri3', 'craft3', 'civic3', 'agri4', 'craft4', 'civic4'] };
  function research() {
    const o = TORD[Bot.cfg.goal] || TORD.def;
    for (const id of o) { if (S.tk && S.tk[id]) continue; if (!Sys.canTech(id)) { Sys.startTech(id); Bot.stat.tech++; } return; }
  }

  // ---- Diplomatie ----
  function dip() {
    const st = Bot.sty, g = Bot.cfg.goal; if (!S.nb || !S.nb.length) return;
    const want = st.dip >= 2 || g === 'hegemonie';
    for (const n of S.nb) {
      if (!n.known || !n.alive) continue;
      const act = a => { try { Dip.act('dq:' + n.id + ':' + a); } catch (e) { err('dip ' + a, e); } };
      if (n.war) { if (S.res.coins > 60 && Math.random() < .7) { act('peace'); if (n.war) act('peace2'); } continue; }
      if (st.dip === 0 && g !== 'hegemonie' && n.rel > -5) continue;
      if (n.rel < (want ? 58 : 25) && S.res.coins > 120 && Math.random() < (want ? .8 : .25)) act(Math.random() < (want ? .3 : .5) ? 'env' : 'gift');
      if (!n.tre.trade && n.rel >= 5 && Math.random() < .5) act('trade');
      if (!n.tre.peace && n.rel >= 10 && Math.random() < .5) act('pact');
      if (want && !n.tre.ally && n.rel >= 36 && Math.random() < .8) act('ally');
      if (st.war && !n.war && !n.tre.peace && !n.tre.ally && dfn(S, 1) > n.mil * 1.5 && S.res.tools >= 6 && S.res.coins > 80 && Math.random() < .3) { act('war:y'); if (n.war) act('attack:y'); }
      else if (st.war && n.war && S.res.tools >= 6 && S.res.coins > 60) act('attack:y');
      if (g === 'hegemonie' && n.war === 0 && n.mil < Dip.pow(S) * .35 && n.exh >= 2) act('subdue:y');
    }
  }

  // ---- Verteidigung ----
  function defense() {
    const st = Bot.sty, f = [.6, .9, 1.25, 1.6, 2][Math.min(4, Math.round(st.def * 2))] || 1, R_ = S.raid;
    const dnow = () => dfn(S) + (S.raid ? S.raid.merc : 0) + Dip.support(S);
    // Soeldner: billig und sofort, solange keine festen Anlagen noetig sind
    if (R_ && dnow() < R_.str * 1.0 && S.res.coins >= 60) { let g = 5; while (g-- && S.res.coins >= 55 && dnow() < R_.str * 1.05) { S.res.coins -= 40; S.raid.merc += 6; Bot.stat.merc++; } }
    if (S.turn < 40 && Bot.cfg.goal !== 'wehr' && st.def < 1.5) return;
    if (!R_ && S.turn < S.nr - 6) return;
    const A = (R_ ? R_.str : rstr(S) * 1.1) * f; let guard = 4;
    while (dnow() < A && guard--) {
      const o = ['castle', 'barracks', 'guard', 'tower'].filter(id => okB(id)); let did = 0;
      for (const id of o) { if (place(id, null, 40)) { did = 1; break; } }
      if (!did && S.stage >= 2 && S.res.stone > 80 && done('wall') < 8 && place('wall', null, 40)) did = 1;
      if (!did) break;
    }
  }
  function scoutCamp() {
    if (S.exp[S.cz] || S.scout) return;
    const zx = S.cz % 3, zy = S.cz / 3 | 0; let best = null, bd = 99;
    for (let i = 0; i < 9; i++) { if (!scoutable(i)) continue; const d = Math.abs(i % 3 - zx) + Math.abs((i / 3 | 0) - zy); if (d < bd) { bd = d; best = i; } }
    if (best != null && S.res.coins >= 20 && S.res.food >= 8) scoutZone(best);
  }
  function expedition_() {
    if (Bot.cfg.goal !== 'wehr' && !(Bot.sty.def >= 2 && Math.random() < .1)) return;
    if (!S.exp[S.cz]) { scoutCamp(); return; }
    const need = rstr(S) * 2.5;
    if (dfn(S, 1) >= need * 1.1 && S.res.tools >= 10 && S.res.coins >= 40 && !S.peace) { expedition(); Bot.stat.exped++; }
  }

  // ---- Instandhaltung ----
  function maintain() {
    for (const b of S.bld.slice()) { const d = B[b.id]; if (d.need && !b.t && b.id !== 'fish' && !tilesNear(S, b.x, b.y, d.need).length) { demolish(b); Bot.stat.demol++; } }
  }

  // ---- Bedarf ----
  function needs(f) {
    const k = stats(S), pop = S.pop, H = houses(); let n = 0; const hold = Bot.hold;
    // 1. Nahrung
    const fneed = 2 + pop * .2, fstock = S.res.food < pop * 10;
    if (f.food < fneed && (fstock || f.food < 0)) {
      const fo = (S.res.food < pop ? ['farm', 'fish', 'orchard', 'pasture'] : ['mill', 'bakery', 'orchard', 'pasture', 'farm', 'fish']).filter(okB).filter(id => (id === 'mill' || id === 'bakery') ? S.res.food > 16 : 1);
      for (const id of fo) if (place(id)) { n++; break; }
    }
    // 2. Rohstoffe
    if ((f.wood < 4 + pop * .1 || (hold && S.res.wood < 120)) && place('wood')) n++;
    if ((f.stone < 2 + pop * .07 || (hold && S.res.stone < 150)) && place('quarry')) n++;
    if (S.stage >= 2 && f.tools < .6 && !tot('smith') && place('smith')) n++;
    if (S.stage >= 2 && f.tools < .4 + pop * .01 && tot('smith') < 3 && S.res.tools < 10 && Math.random() < .3 && place('smith')) n++;
    // 3. Wohnraum
    const sp = k.home - pop;
    if (sp < Math.max(4, pop * .25)) { const id = okB('tenement') && S.res.stone > 60 ? 'tenement' : 'house'; if (place(id)) n++; }
    for (const h of H) if (h.id === 'house' && (h.lv || 1) < 3 && S.stage >= (h.lv || 1) + 1) { const nd = hneeds(h); if (nd.w && nd.m && ((h.lv || 1) === 1 || nd.i)) { const c = UPC[h.lv || 1]; if (aff(c) && !(hold && S.res.stone < 150)) { for (const q in c) S.res[q] -= c[q]; h.lv = (h.lv || 1) + 1; Bot.stat.upg++; n++; break; } } }
    // 4. Arbeitsplaetze: Arbeit fuer alle ist Voraussetzung fuer Zuzug
    if (k.jobs < pop + 2 && !hold) { const o = ['market', 'inn', 'wood', 'farm', 'school', 'quarry', 'orchard', 'sheep', 'kontor'].filter(okB).sort(() => Math.random() - .5); for (const id of o) if (place(id, null, 5)) { n++; break; } }
    // 5. Brunnen / Markt / Gasthaus bei den Haeusern
    const nw = H.find(h => !svc2(S, h, 'well', 6)); if (nw && place('well', nw)) n++;
    const nm = H.find(h => !svc2(S, h, 'market', 8)); if (nm && H.length >= 3 && !hold && place('market', nm)) n++;
    const ni = H.find(h => !svc2(S, h, 'inn', 8)); if (ni && S.stage >= 2 && H.length >= 6 && !hold && place('inn', ni)) n++;
    if (pop >= 12 && !done('hosp') && okB('hosp') && !hold && place('hosp', H[0])) n++;
    if (S.stage >= 2 && pop >= 18 && !done('firehouse') && !hold && place('firehouse')) n++;
    // 6. Lager
    const full = Object.keys(S.res).filter(q => !NOCAP.includes(q) && S.res[q] > k.cap * .92 && f[q] > 0);
    if (full.length && S.stage >= 2 && place('store')) n++;
    return n;
  }

  // ---- Wunschliste je Ziel und Stil: [Gebaeude, Anzahl, kritisch] ----
  function wishes() {
    const g = Bot.cfg.goal, st = Bot.sty, pop = S.pop, stg = S.stage, W = [];
    const add = (id, n, crit) => W.push([id, Math.floor(n), !!crit]);
    if (g === 'wissen' || st.know >= 1.5) { add('school', 2 + pop / 14, 1); add('library', 1 + pop / 60, 1); add('mine', 1, 1); add('smelter', 1, 1); add('scholar', 1 + pop / 100, 1); add('univ', 1, 1); }
    if (g === 'wehr') { add('school', 2, 1); add('guard', 3 + pop / 40, 1); add('mine', 1, 1); add('smelter', 1, 1); add('barracks', 1 + pop / 25, 1); add('castle', 1, 1); }
    if (g === 'kultur' || st.cult >= 1.5) { add('sheep', 2, 1); add('weaver', 1 + pop / 70, 1); add('chapel', 1 + pop / 30); add('library', 1, 1); add('theater', 1, 1); add('cathedral', 1, 1); add('bath', 1 + pop / 50); add('inn', 1 + pop / 30); add('brewery', 1); }
    if (g === 'wohlstand' || st.trade >= 1.5) { add('school', 1); add('market', 2 + pop / 30); add('kontor', 1, 1); add('inn', 1 + pop / 30); add('harbor', 1); add('mine', 1); add('smelter', 1); add('mint', 1); add('sheep', 1); add('weaver', 1); }
    if (g === 'harmonie') { add('chapel', 1 + pop / 25); add('inn', 1 + pop / 20); add('bath', 1 + pop / 40); add('brewery', 1 + pop / 60); add('theater', 1); add('hosp', 1 + pop / 60); add('sheep', 1); add('weaver', 1); add('market', 2 + pop / 25); }
    if (g === 'hegemonie') { add('tower', 1); add('guard', 1 + pop / 40); add('barracks', 1); add('mine', 1); add('smelter', 1); }
    if (st.def >= 1.5) { add('guard', 2); add('barracks', 1); add('mine', 1); add('smelter', 1); add('castle', 1); }
    if (g === 'klassisch' || g === 'frei') { add('chapel', pop / 40); add('inn', 1 + pop / 40); }
    add('market', 1 + pop / 40); add('well', 1 + pop / 14); add('school', st.know * 1.2 + pop / 40);
    add('smith', 1); add('chapel', stg >= 2 ? 1 : 0);
    add('brewery', pop > 40 ? 1 : 0);
    if (stg >= 2 && st.eco >= 1) { add('sheep', 1); add('weaver', 1); add('orchard', 1); add('pasture', 1); }
    return W;
  }

  // ---- Auftraege, Gesetze ----
  function misc() {
    try { const O = S.ords || []; for (let i = 0; i < O.length; i++) { const o = O[i]; if (o && S.res[o.k] >= o.n) { const b = S.od || 0; Sys.fulfil(i); if ((S.od || 0) > b) { Bot.stat.orders++; break; } } } } catch (e) { err('orders', e); }
    try { if (S.cn && S.cn.length) { const id = S.cn.find(l => aff(LAWS[l].c)); if (id) adopt(id); S.cn = null; } } catch (e) { err('law', e); }
    for (const b of S.bld) if (b.dmg && S.res.coins >= 5) { S.res.coins -= 5; b.dmg = 0; Bot.stat.repair++; }
    // Steuer: Zufriedenheit auf das Ziel des Pfades halten
    const al = S.stage === 1 ? [1, 2, 3] : S.stage === 2 ? [0, 1, 2, 3] : [0, 1, 2, 3, 4], tgt = { harmonie: 86, kultur: 79 }[Bot.cfg.goal] || 58; let t = S.tax == null ? 2 : S.tax, want = t;
    if (S.sat < tgt - 3) want = t - 1; else if (S.sat > tgt + 8 && S.res.coins < 300) want = t + 1; else if (S.sat > tgt + 22) want = t + 1;
    if (S.sat < 30) want = t - 1;
    want = Math.max(al[0], Math.min(al[al.length - 1], want)); if (want !== t) S.tax = want;
    // Notkauf Nahrung
    if (S.res.food < S.pop * .8 && S.res.coins > 40) for (let i = 0; i < 3 && S.res.coins > buyP('food') + 10 && S.res.food < S.pop * 2; i++) trade('food', 0);
    // Verkauf von Ueberschuss
    const k = stats(S); if (S.res.coins < 60) for (const q of ['wood', 'stone', 'food']) if (S.res[q] > k.cap * .85) { for (let i = 0; i < 3; i++) trade(q, 1); }
    if (Bot.sty.trade >= 1.5) for (const q of ['cloth', 'iron', 'beer', 'wool']) { while ((S.res[q] || 0) >= 20) trade(q, 1); }
  }

  // ---- ein Zug ----
  Bot.turn = function () {
    const st = Bot.stat, t0 = performance.now();
    let f; try { f = fc(); } catch (e) { err('forecast', e); f = {}; for (const k of R) f[k] = 0; }
    Bot.hold = 0; Bot.f = f;
    const steps = [['misc', () => misc()], ['research', () => research()], ['maintain', () => maintain()], ['defense', () => defense()]];
    for (const [nm, fn] of steps) { try { fn(); } catch (e) { err(nm, e); } }
    // kritische Bauten des Ziels zuerst: wenn sie nur an Mitteln scheitern, wird gespart
    let built = 0;
    try {
      for (const [id, n, crit] of wishes()) {
        if (built >= 2) break; if (!okB(id) || n <= 0 || tot(id) >= n) continue;
        const near = id === 'chapel' || id === 'bath' || id === 'theater' ? rnd(houses()) : null;
        if (place(id, near, crit ? 0 : 25)) { built++; continue; }
        if (crit && Bot.lastFail === 'Mittel' && S.turn > 25) { Bot.hold = 1; break; }
      }
    } catch (e) { err('wishes', e); }
    for (const [nm, fn] of [['needs', () => needs(f)], ['expand', () => (S.turn % 3 === 0 || S.res.coins > 300) && expand()], ['dip', () => (S.turn % 2 === 0) && dip()], ['exp', () => expedition_()]]) { try { fn(); } catch (e) { err(nm, e); } }
    st.ms += performance.now() - t0;
  };

  // ---- Partie ----
  Bot.run = function (cfg) {
    cfg = Object.assign({ scn: 'zufall', goal: 'klassisch', diff: 1, nbn: 2, mood: 0, nbs: 1, style: 'baumeister', maxTurns: 420 }, cfg);
    if (cfg.seed != null) { let s = cfg.seed >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    Bot.cfg = cfg; Bot.sty = STYLES[cfg.style] || STYLES.baumeister;
    Bot.stat = { built: {}, fail: {}, repair: 0, demol: 0, room: 0, err: [], zones: 0, tech: 0, merc: 0, exped: 0, upg: 0, orders: 0, ms: 0, hist: [], maxCoinsGain: 0, anomalies: [] };
    Sys.auto = true; Sys.cfg = Object.assign({}, Sys.cfg, { scn: cfg.scn, goal: cfg.goal === 'klassisch' && cfg.scn !== 'zufall' ? '' : cfg.goal, diff: cfg.diff, nbn: cfg.nbn, mood: cfg.mood, nbs: cfg.nbs });
    newGame({ scn: cfg.scn, goal: cfg.goal, diff: cfg.diff, nbn: cfg.nbn, mood: cfg.mood, nbs: cfg.nbs });
    const st = Bot.stat; let prev = S.res.coins;
    while (!S.won && !S.lost && S.turn < cfg.maxTurns) {
      Bot.turn();
      const c0 = S.res.coins;
      try { nextTurn(); } catch (e) { err('nextTurn', e); break; }
      const g = S.res.coins - c0; if (g > st.maxCoinsGain) st.maxCoinsGain = g;
      for (const k of R) { const v = S.res[k]; if (!isFinite(v) || v < -1e-6) { st.anomalies.push('P' + S.turn + ' ' + k + '=' + v); S.res[k] = 0; } }
      if (!isFinite(S.pop) || S.pop < 0) { st.anomalies.push('P' + S.turn + ' pop=' + S.pop); break; }
      if (S.turn % (cfg.hist || 25) === 0) { const k = stats(S); st.hist.push([S.turn, S.pop, Math.round(S.sat), S.stage, Math.round(S.res.coins), S.bld.length, Object.keys(S.tk || {}).length, Math.round(S.res.food), Math.round(S.res.wood), Math.round(S.res.stone), Math.round(S.res.tools), k.home, k.jobs, S.tax]); }
    }
    const nbs = (S.nb || []).map(n => (n.alive ? '' : '†') + (n.war ? 'K' : '') + (n.tre.ally ? 'B' : '') + (n.vas ? 'V' : '') + (n.tre.trade ? 'H' : '') + (n.tre.peace ? 'F' : '')).join(',');
    const gl = GOALS[S.goal || 'klassisch'].chk ? GOALS[S.goal || 'klassisch'].chk(S).map(x => (x[1] ? '✓' : '✗') + x[0] + ' ' + x[2]).join('; ') : '';
    return { cfg, won: !!S.won, lost: S.lost || '', turn: S.turn, pop: S.pop, sat: Math.round(S.sat), stage: S.stage, coins: Math.round(S.res.coins), bld: S.bld.length, tech: Object.keys(S.tk || {}).length, rw: S.rw || 0, rd: S.rd || 0, cd: S.cd || 0, od: S.od || 0, zones: S.zones.filter(Boolean).length, nbs, goal: gl, stat: st, res: Object.fromEntries(R.map(k => [k, Math.round(S.res[k])])) };
  };
  Bot._ = { findSpot, route, place, free, resTgt, net: () => net(S) };
  return Bot;
})();
