// Reference economy simulation for Pop Atlas. Reads content/*.json only.
// Usage: node tools/simulate-reference.mjs [--seeds 5] [--json] [--check]
// All amounts are in Coin Units (CU) of the current page. Docs: docs/02_ECONOMY.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const eco = J('economy.json'), slot = J('slot.json'), chests = J('chests.json'), comp = J('companions.json'), events = J('events.json'), cal = J('liveops_calendar.json'), daily = J('daily.json'), cards = J('cards.json'), shop = J('shop.json'), social = J('social.json');
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : Number(args[i + 1]); };
const SEEDS = opt('--seeds', 5);
const DAY = 86400, T0 = Date.parse(cal.epoch) / 1000, mod = (a, b) => ((a % b) + b) % b;
const EV = Object.fromEntries(events.eventTypes.map((e) => [e.id, e]));
const at = (list, theme, key) => { let v = null; for (const x of list) if (theme >= x.fromTheme) v = x[key]; return v; };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function activeEvents(now) {
  const out = [], w0 = Math.floor((now - T0) / 604800);
  for (const w of [w0 - 1, w0]) for (const s of cal.weeklyTemplate) {
    const id = s.rotation[mod(w, s.rotation.length)]; if (!id) continue;
    const start = T0 + w * 604800 + s.startHour * 3600;
    if (now >= start && now < start + EV[id].durationSec) out.push({ id, start });
  }
  const d0 = Date.parse(cal.dailyBoosts.dayEpoch) / 1000, d = Math.floor((now - d0) / DAY), h = mod(now - d0, DAY) / 3600;
  cal.dailyBoosts.windowsStartHourOfDayUtc.forEach((x, n) => { if (h >= x && h < x + cal.dailyBoosts.durationHours) out.push({ id: cal.dailyBoosts.list[mod(3 * d + n, 7)], start: d0 + d * DAY + x * 3600 }); });
  return out;
}
const totalWeight = slot.outcomes.reduce((a, o) => a + o.weight, 0);
const triples = slot.outcomes.filter((o) => new Set(o.reels).size === 1);
const symKey = { sym_dot: 'land_dot', sym_leaf: 'land_leaf', sym_sun: 'land_sun', sym_plane: 'land_plane', sym_flap: 'land_flap', sym_weight: 'land_weight', sym_ink: 'land_ink', sym_crease: 'land_crease', sym_crumple: 'land_crumple' };
const DIRS8 = (dx, dy) => Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
// Plays one Flap Caper with a sensible policy: follow arrows, leave when the next lift is not worth the risk.
export function playCaper(R, coverId, skill, muffle) {
  const c = eco.caper.covers.find((x) => x.id === coverId), cells = [], G = eco.caper.grid[0];
  cells.push('M'); for (let i = 0; i < c.bigCount; i++) cells.push('B'); for (let i = 0; i < c.smallCount; i++) cells.push('S'); for (let i = 0; i < c.creakCount; i++) cells.push('C');
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  let cand = new Set(cells.keys()), loot = 0, noise = 0, found = false, open = new Set(), woke = false;
  for (let n = 0; n < eco.caper.maxLifts; n++) {
    const closed = [...cells.keys()].filter((i) => !open.has(i));
    const pool = !found && R() < skill ? closed.filter((i) => cand.has(i)) : closed;
    let pick = pool[Math.floor(R() * pool.length)] ?? closed[0];
    if (n === 0 && eco.caper.firstLiftSafe && cells[pick] === 'C') { const s = closed.filter((i) => cells[i] !== 'C' && cells[i] !== 'M'); const k = s[Math.floor(R() * s.length)]; [cells[pick], cells[k]] = [cells[k], cells[pick]]; }
    open.add(pick); const v = cells[pick];
    if (v === 'C') { if (muffle) muffle = false; else noise++; if (noise >= eco.caper.noiseToWake) { woke = true; loot *= 1 - eco.caper.wakePenaltyFraction; break; } }
    else { loot += v === 'M' ? c.motherLodeCu : v === 'B' ? c.bigCu : c.smallCu; if (v === 'M') found = true; }
    cand.delete(pick);
    if (v === 'B' || v === 'S') { const m = cells.indexOf('M'), d = DIRS8((m % G) - (pick % G), Math.floor(m / G) - Math.floor(pick / G)); cand = new Set([...cand].filter((i) => DIRS8((i % G) - (pick % G), Math.floor(i / G) - Math.floor(pick / G)) === d)); }
    if (found && noise === eco.caper.noiseToWake - 1 && !muffle && cells.some((x, i) => x === 'C' && !open.has(i))) break;
  }
  if (!woke) loot += eco.caper.cleanGetawayBonusCu;
  return { loot, found, woke };
}
export function simulate(persona, seed, maxDays = 1600) {
  const R = rng(seed * 7919 + 13), S = { theme: 1, level: [0, 0, 0, 0, 0], flopped: new Set(), cu: eco.start.coinsCu, ink: eco.start.energy, shield: 1, folds: 0, bank: [], scraps: 0, presses: 0, weightedPresses: 0, inkSpent: 0, sinceTriple: 0, ftue: 0, food: { food_biscuit: 0, food_tart: 0, food_feast: 0 }, awake: {}, xp: {}, parcels: 0, parcelCount: {}, pity: 0, dup: 0, pages: {}, inkOut: 0, sessions: 0, albumsDone: 0, calDay: 0, ribbons: 0, spend: 0, scoreEma: 220 };
  const src = {}, cuSrc = {}, inst = new Map(), evStats = {}, albumStats = [];
  let now = T0 + 7 * 3600 * 0, owned = new Set(), albumIdx = -1, lastInk = now, label = 'press', passPts = 0, passStep = 0, passIdx = -1, startTime = now, activeSec = 0, boostList = [], topsyLeft = 0;
  const cardsOf = (a) => a.sets.flatMap((s) => s.cards.map((c) => ({ ...c, set: s })));
  let album, albumCards;
  const lvl = (c) => S.xp[c] === undefined ? 0 : (() => { let x = S.xp[c], l = 1; while (l < comp.levelCap && x >= comp.xpToReachLevel[l]) { x -= comp.xpToReachLevel[l]; l++; } return l; })();
  const compOn = (id) => { const c = comp.companions.find((x) => x.id === id); return S.theme >= c.unlockTheme && (S.awake[id] || 0) > now ? c.ability.valueByLevel[Math.max(0, lvl(id) - 1)] : 0; };
  const cap = () => at(eco.energy.capByTheme, S.theme, 'cap');
  const addCu = (n) => { S.cu += n; cuSrc[label] = (cuSrc[label] || 0) + n; };
  const addInk = (n) => { S.ink += n; src[label] = (src[label] || 0) + n; };
  function openParcel(id) {
    const c = chests.chests.find((x) => x.id === id); S.parcels++; S.parcelCount[id] = (S.parcelCount[id] || 0) + 1; bump('parcel_open', 1);
    let fresh = 0; const n = c.cards + (c.cards && boost('extra_stamps') ? 1 : 0);
    const draws = []; for (let i = 0; i < n; i++) { let x = R() * 100, r = 1; for (; r < 5; r++) { x -= c.odds[r]; if (x < 0) break; } draws.push(r); }
    if (c.guarantee?.minRarity && !draws.some((r) => r >= c.guarantee.minRarity)) draws[draws.length - 1] = c.guarantee.minRarity;
    draws.forEach((r, i) => { let pool = albumCards.filter((k) => k.rarity === r); if (c.guarantee?.gilded && i === draws.length - 1) pool = albumCards.filter((k) => k.golden); if (!pool.length) pool = albumCards.filter((k) => k.rarity === r - 1);
      let k = pool[Math.floor(R() * pool.length)];
      if (owned.has(k.id) && S.pity >= chests.rules.pity.parcelsWithoutNewStamp && !fresh) { const miss = pool.filter((q) => !owned.has(q.id) && !q.golden); if (miss.length) k = miss[0]; }
      if (owned.has(k.id)) { S.dup++; S.scraps += chests.scrapValues[k.rarity] * (k.golden ? chests.gildedScrapMultiplier : 1) * (boost('scrap_multiplier')?.value || 1); bump('stamp_dup', 1); } else gain(k), fresh++; });
    if (c.cards) S.pity = fresh ? 0 : S.pity + 1; c.extras.forEach(reward);
  }
  function gain(k) { owned.add(k.id); bump('stamp_new', 1); if (k.set.cards.every((q) => owned.has(q.id))) { const p = label; label = 'stamps'; k.set.rewards.forEach(reward); label = p; if (albumCards.every((q) => owned.has(q.id))) { S.albumsDone++; albumDoneDay = (now - T0) / DAY; label = 'stamps'; album.rewards.forEach(reward); label = p; } } }
  let albumDoneDay = null;
  function reward(r) {
    if (r.type === 'coins') addCu(r.cu); else if (r.type === 'energy') addInk(r.amount); else if (r.type === 'shield') S.shield = Math.min(at(eco.shield.capByTheme, S.theme, 'cap'), S.shield + r.amount);
    else if (r.type === 'chest') { if (S.theme >= 4) openParcel(r.chestId); } else if (r.type === 'companion_food') S.food[r.foodId] += r.amount; else if (r.type === 'companion_xp') { for (const c of comp.companions) if (S.theme >= c.unlockTheme) { S.xp[c.id] = (S.xp[c.id] || 0) + r.amount; break; } }
    else if (r.type === 'fold') for (let i = 0; i < r.amount; i++) fold(1); else if (r.type === 'scraps') S.scraps += r.amount;
  }
  const boost = (effect) => boostList.find((e) => e.params.effect === effect)?.params;
  function bump(metric, n, pressure = 1) {
    for (const a of activeNow) { const e = EV[a.id]; if (S.theme < e.unlockTheme || !e.milestones.length) continue; if (e.params.requiresAwakeCompanion && !comp.companions.some((c) => (S.awake[c.id] || 0) > now)) continue;
      for (const s of e.sources) if (s.metric === metric) { const k = a.id + a.start; const q = inst.get(k) || { id: a.id, tok: 0, step: 0 }; q.tok += n * s.amount * (s.scalesWithPressure ? pressure : 1); inst.set(k, q); claim(q, e); } }
  }
  function claim(q, e) { while (q.step < e.milestones.length && q.tok >= e.milestones[q.step].tokens) { const p = label, m = e.milestones[q.step++]; passPts += 4; label = 'events'; m.rewards.forEach(reward); label = p; } }
  function fold(m) { S.bank.push(m); if (S.theme < 2) { S.bank.length = 0; return; } if (S.bank.length >= 8) { const mean = S.bank.reduce((a, b) => a + b, 0) / S.bank.length; S.bank.length = 0; const p = label; label = 'foldlings'; if (S.foldAlt = !S.foldAlt) addCu(75 * mean); else addInk(Math.round(3 * mean)); label = p; bump('foldling_done', 1); } }
  const prank = (m, t) => { const ok = R() < 0.78, b = (1 + compOn('comp_snip')) * t * (boost('prank_multiplier')?.value || 1); label = 'pranks'; addCu((ok ? eco.prank.successCu : eco.prank.blockedCu) * m * b); bump('prank_done', 1, m); if (ok) bump('prank_success', 1, m); label = 'press'; activeSec += 5; };
  const caper = (m, t) => { const r = playCaper(R, 'plump', persona.caperSkill, lvl('comp_blot') >= 5 && compOn('comp_blot')); label = 'capers'; addCu(r.loot * m * t * (1 + compOn('comp_snip')) * (boost('caper_multiplier')?.value || 1)); bump('caper_done', 1, m); if (r.found) bump('mother_lode', 1, m); if (!r.woke) bump('caper_clean', 1, m); label = 'press'; activeSec += 12; };
  function press(m, free) {
    const f = compOn('comp_blot'); S.presses++; S.weightedPresses += m; activeSec += 2.6;
    if (!free && !(f && S.presses % f === 0)) { S.ink -= m; S.inkSpent += m; bump('ink_spent', m); dayInk += m; }
    let o; const fs0 = slot.ftueScript[S.ftue]; if (fs0) { o = slot.outcomes.find((x) => x.id === fs0.outcomeId); S.ftue++; }
    else if (S.sinceTriple >= slot.rules.mercy.maxPressesWithoutTriple) { let x = R() * triples.reduce((a, q) => a + q.weight, 0); o = triples.find((q) => (x -= q.weight) < 0) || triples[0]; }
    else { const tb = boost('outcome_weight_multiplier'), extra = tb ? slot.outcomes.find((q) => q.id === tb.outcomeId).weight * (tb.value - 1) : 0; let x = R() * (totalWeight + extra); o = slot.outcomes.find((q) => (x -= q.weight * (tb && q.id === tb.outcomeId ? tb.value : 1)) < 0) || slot.outcomes[0]; }
    const tri = new Set(o.reels).size === 1; S.sinceTriple = tri ? 0 : S.sinceTriple + 1; const t = free ? slot.topsy.coinMultiplier : 1; label = free ? 'topsy' : 'press';
    const sun = boost('symbol_coin_multiplier'), fm = boost('fold_multiplier')?.value || 1;
    for (const r of o.rewards) { if (r.type === 'coins') addCu(r.cu * m * t * (sun && o.reels.includes(sun.symbolId) ? 1.5 : 1)); else if (r.type === 'energy') addInk(r.amount * m); else if (r.type === 'fold') for (let i = 0; i < r.amount * fm; i++) fold(m); else if (r.type === 'shield') { if (S.shield >= at(eco.shield.capByTheme, S.theme, 'cap')) addInk(eco.shield.overflowReward.amount * m); else S.shield++; } }
    if (tri && boost('triple_bonus_cu')) addCu(boost('triple_bonus_cu').value * m);
    for (const s of o.reels) bump(symKey[s], 1, m); bump('press', 1, m); if (tri) bump('triple', 1, m);
    if (o.action === 'attack') prank(m, t); if (o.action === 'raid') caper(m, t); if (o.action === 'topsy' && S.theme >= 1) { if (!free) { topsyLeft = slot.topsy.freePresses; while (topsyLeft-- > 0) press(m, true); } }
  }
  function bumpClub(a, hrs) { const e = EV[a.id]; if (S.theme < e.unlockTheme) return; const k = a.id + a.start, q = inst.get(k) || { id: a.id, tok: 0, step: 0 }; q.tok += 10500 / 72 * Math.min(hrs, (now - a.start) / 3600); inst.set(k, q); claim(q, e); }
  // Scrap Bench policy: wait for the second half of the season, then buy the Stamps that parcels rarely give.
  const picks = {}; function bench(d) {
    if (mod(now - T0, cal.albumSeasons.lengthDays * DAY) < 28 * DAY) return; const wk = Math.floor(d / 7), miss = albumCards.filter((k) => !owned.has(k.id)); if (!miss.length) return;
    const can = (id) => (picks[id + wk] || 0) < chests.scrapBench.find((x) => x.id === id).weeklyLimit, buy = (id, k) => { const c = chests.scrapBench.find((x) => x.id === id).cost; if (!k || !can(id) || S.scraps < c) return false; S.scraps -= c; picks[id + wk] = (picks[id + wk] || 0) + 1; gain(k); return true; };
    if (buy('bench_pick_gilded', miss.filter((k) => k.golden).sort((a, b) => b.rarity - a.rarity)[0])) return; if (miss.some((k) => k.golden) && can('bench_pick_gilded') && S.scraps > 250) return;
    if (buy('bench_pick_epic', miss.find((k) => k.rarity === 5 && !k.golden))) return; buy('bench_pick_rare', miss.find((k) => k.rarity === 4 && !k.golden)); if (miss.length < 12) buy('bench_pick_common', miss.find((k) => k.rarity <= 3 && !k.golden));
  }
  let activeNow = [], dayInk = 0, streakPulls = 0;
  function build() {
    for (;;) {
      const tot = eco.landmarkCost.totalCuTable[S.theme - 1]; let best = null;
      for (let s = 0; s < 5; s++) if (S.level[s] < 4) { const c = Math.max(1, Math.round(tot * eco.landmarkCost.slotShare[s] * eco.landmarkCost.levelShare[S.level[s]])) * (1 - (boost('build_discount')?.value || 0)); if (!best || c < best.c) best = { s, c }; }
      for (const s of [...S.flopped]) { const c = S.theme <= eco.repair.freeUntilTheme ? 0 : tot * eco.landmarkCost.slotShare[s] * eco.landmarkCost.levelShare[Math.max(0, S.level[s] - 1)] * eco.repair.costFraction; if (S.cu >= c) { S.cu -= c; S.flopped.delete(s); } }
      if (!best || S.cu < best.c || S.flopped.has(best.s)) return;
      S.cu -= best.c; S.level[best.s]++; activeSec += 3; let back = compOn('comp_marble'); if (R() < persona.crispRate) { back += Math.min(eco.crisp.maxRebate, eco.crisp.perfectRebate + streakPulls * eco.crisp.streakBonusPerPull); streakPulls++; bump('crisp_pull', 1 + Math.min(1, streakPulls * 0.2)); } else streakPulls = 0;
      label = 'rebate'; addCu(best.c * back); label = 'press'; bump('build_level', 1); bump('build_spend_cu', best.c);
      if (S.level.every((x) => x === 4)) {
        S.pages[S.theme] = { day: (now - T0) / DAY, min: activeSec / 60, presses: S.presses }; label = 'pages';
        at(eco.pageCompletion.byTheme, S.theme, 'rewards').forEach(reward); if (S.theme % 12 === 0) eco.pageCompletion.chapterFinale.forEach(reward); bump('page_complete', 1); label = 'press'; activeSec += 20;
        if (S.theme === 300) return; S.cu *= eco.coinUnit.table[S.theme - 1] / eco.coinUnit.table[S.theme]; S.theme++; S.level = [0, 0, 0, 0, 0]; S.flopped.clear();
      }
    }
  }
  for (let d = 0; d < maxDays && !S.pages[300]; d++) {
    dayInk = 0;
    const hours = d === 0 ? [0.1, ...persona.sessionHoursUtc.filter((h) => h > 8).map((h) => h - 8)] : persona.sessionHoursUtc.map((h) => h - 8);
    for (const [hi, h] of hours.entries()) {
      const prev = now; now = Math.max(now, T0 + d * DAY + h * 3600); const away = (now - prev) / 3600; activeNow = activeEvents(now); boostList = activeNow.map((a) => EV[a.id]).filter((e) => e.params.effect && S.theme >= e.unlockTheme);
      const ai = mod(Math.floor((now - T0) / (cal.albumSeasons.lengthDays * DAY)), 1e9); if (ai !== albumIdx) { if (album) albumStats.push({ owned: owned.size, doneDay: albumDoneDay }); albumIdx = ai; album = cards.albums.find((a) => a.id === cal.albumSeasons.albums[ai % 2]); albumCards = cardsOf(album); owned = new Set(); albumDoneDay = null; }
      const pi = Math.floor((now - T0) / (28 * DAY)); if (pi !== passIdx) { passIdx = pi; passPts = 0; passStep = 0; }
      const c = cap(); if (S.ink < c) { const g = Math.min(c - S.ink, (now - lastInk) / eco.energy.regenSeconds * (boost('ink_regen_multiplier') ? 1.3 : 1)); src.regen = (src.regen || 0) + g; S.ink += g; } lastInk = now; S.ink = Math.floor(S.ink); S.sessions++;
      if (S.theme >= eco.whileAway.startsAtTheme && away > 1) { const mx = at(eco.whileAway.maxPranks, S.theme, 'max'); for (let i = 0; i < mx; i++) if (R() < 1 - (1 - eco.whileAway.prankChancePerHour) ** ((away - 1) / mx)) { if (S.shield > 0) S.shield--; else if (S.flopped.size < 2) { const b = [0, 1, 2, 3, 4].filter((s) => S.level[s] > 0); if (b.length) S.flopped.add(b[Math.floor(R() * b.length)]); } } }
      if (hi === 0) {
        label = 'daily'; addInk(eco.energy.shakeTheBottle.amount); reward(shop.dailyFree.cycle[d % 7][0]);
        if (S.theme >= 3) { const tb = daily.fortuneFolder.table; let x = R() * 100; const p = tb.find((q) => (x -= q.weight) < 0); p.rewards.forEach(reward); S.ribbons = Math.min(7, S.ribbons + 1); daily.fortuneFolder.streak.bonusByRibbons[S.ribbons].forEach(reward); daily.loginCalendar.days[S.calDay++ % 28].rewards.forEach(reward); passPts += 20; }
        label = 'gifts'; if (S.theme >= 5) { const n = at(social.penPals.countByTheme, S.theme, 'count'); let g = 0; for (let i = 0; i < n; i++) if (R() < 0.75) g++; addInk(g); addCu(g * 3 + n * 2); }
        label = 'clubs'; if (S.theme >= 10 && d % 7 === 0) social.clubs.weeklyGoal.tiers.slice(0, persona.id === 'casual' ? 2 : 3).forEach((t) => t.rewards.forEach(reward));
        label = 'login'; for (const a of activeNow) { const e = EV[a.id]; if (a.id === 'evt_seven_letters' && S.theme >= 5) e.params.days[Math.min(6, Math.floor((now - a.start) / DAY))].forEach(reward); }
        if (S.theme >= 9) { label = 'bookmarks'; addCu((S.theme >= 40 ? 3 : S.theme >= 18 ? 2 : 1) * 6 * 16 * 1.3); }
        if (persona.purchases && S.theme >= 8 && d % 7 === 4) { label = 'shop'; shop.products.find((p) => p.id === persona.weeklyProductId).grants.forEach(reward); S.spend += 9.99; }
      }
      if (hi === hours.length - 1 && S.theme >= 3) { label = 'errands'; const n = Math.round(5 * persona.questCompletion - 0.3 + R() * 0.6), r = [[6, 0], [6, 0], [8, 60], [8, 60], [12, 120]]; for (let i = 0; i < Math.min(5, n); i++) { addInk(r[i][0]); addCu(r[i][1]); passPts += 25; } if (n >= 5) daily.errands.allDoneRewards.forEach(reward); if (d % 7 === 6 && persona.questCompletion > 0.7) daily.errands.weeklyMeter.rewards.forEach(reward); label = 'ribbons'; if (S.theme >= 7) { addInk(3); addCu(25); } }
      if (S.theme >= 12) { label = 'pass'; const e = EV.evt_library_card; while (passStep < 40 && passPts >= e.milestones[passStep].tokens) { e.milestones[passStep++].rewards.forEach(reward); } }
      for (const f of ['food_feast', 'food_tart', 'food_biscuit']) for (const cc of comp.companions) if (S.theme >= cc.unlockTheme && (S.awake[cc.id] || 0) < now + 600 && S.food[f] > 0) { S.food[f]--; const fd = comp.foods.find((x) => x.id === f); S.awake[cc.id] = now + fd.awakeSeconds * (boost('food_multiplier')?.duration || 1); S.xp[cc.id] = (S.xp[cc.id] || 0) + comp.rules.xpPerFeeding[f] * (boost('food_multiplier')?.xp || 1); bump('companion_fed', 1); }
      for (const a of activeNow) if (a.id === 'evt_chapter_challenge') bumpClub(a, away);
      label = 'press'; build();
      for (const a of activeNow) { const e = EV[a.id]; if (e.archetype !== 'minigame' || S.theme < e.unlockTheme) continue; const plays = Math.round((3 / hours.length + dayInk / 40 / hours.length + (hi ? 0 : 1)) * persona.minigameShare * 1.1); const mg = events.minigames.find((m) => m.eventTypeId === a.id); label = 'minigames'; for (let i = 0; i < plays; i++) { addCu(mg.averageRewardCu); bump('minigame_score', mg.averageScore * (0.6 + R() * 0.8)); bump('minigame_play', 1); activeSec += mg.playSeconds; } label = 'press'; }
      let guard = 0; while (guard++ < 4000) { let m = 1; for (const b of slot.betLevels) if (S.theme >= slot.betUnlockTheme[b.multiplier] && S.ink >= Math.max(b.minEnergy, b.multiplier * 22)) m = b.multiplier; if (S.ink < m) { if (S.ink >= 1) m = 1; else break; } press(m, false); if (guard % 5 === 0 || S.theme < 6) build(); if (S.pages[300]) break; }
      S.inkOut++; build(); lastInk = now;
      if (S.theme >= 8 && hi === 0 && S.cu > 1000 && R() < 0.5) { S.cu -= 1000; label = 'bought'; openParcel('chest_parcel'); }
      if (S.theme >= 15) bench(d);
      if (S.theme >= 15 && hi === 0) { const w = social.penPals.swaps; for (let i = 0; i < w.offersPerDay; i++) if (R() < w.missingStampChance) { const r = 1 + Math.floor(R() * w.maxRarity), k = albumCards.find((q) => !owned.has(q.id) && !q.golden && q.rarity === r); if (k) { gain(k); bump('swap_done', 1); } } const q = albumCards.filter((k) => !owned.has(k.id) && !k.golden).sort((a, b) => b.rarity - a.rarity)[0]; if (q && R() < w.requestFillChanceByRarity[q.rarity] * persona.questCompletion) gain(q); }
    }
  }
  for (const q of inst.values()) { const e = EV[q.id]; const s = (evStats[q.id] ||= { n: 0, share: 0, full: 0 }); s.n++; s.share += q.step / e.milestones.length; s.full += q.step === e.milestones.length ? 1 : 0; }
  return { S, src, cuSrc, evStats, albumStats, days: (now - T0) / DAY };
}
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
export const BANDS = eco.simulation.bands || {};
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = {}, R = rng(99); let l = 0, w = 0, mm = 0; const N = 40000;
  const caperStats = {}; for (const c of eco.caper.covers) for (const sk of [0.6, 0.85]) { l = w = mm = 0; for (let i = 0; i < N; i++) { const r = playCaper(R, c.id, sk, false); l += r.loot; w += r.woke; mm += r.found; } caperStats[c.id + '@' + sk] = { meanLootCu: +(l / N).toFixed(1), wake: +(w / N).toFixed(3), motherLode: +(mm / N).toFixed(3) }; }
  out.caper = caperStats; let fails = 0;
  for (const p of eco.simulation.personas) {
    const runs = []; for (let s = 1; s <= SEEDS; s++) runs.push(simulate(p, s));
    const pg = (k) => { const a = runs.map((r) => r.S.pages[k]).filter(Boolean); return a.length ? { day: +mean(a.map((x) => x.day)).toFixed(2), activeMin: +mean(a.map((x) => x.min)).toFixed(1), presses: Math.round(mean(a.map((x) => x.presses))) } : null; };
    const days = mean(runs.map((r) => r.days)), per = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, +(v / runs[0].days).toFixed(1)]));
    const r0 = runs[0], cat = {}; for (const r of runs) for (const [id, s] of Object.entries(r.evStats)) { const c = (cat[EV[id].archetype] ||= { n: 0, share: 0, full: 0 }); c.n += s.n; c.share += s.share; c.full += s.full; }
    const o = { pages: Object.fromEntries([1, 2, 3, 5, 10, 25, 50, 100, 200, 300].map((k) => [k, pg(k)])), days: +days.toFixed(0), inkSpentPerDay: +mean(runs.map((r) => r.S.inkSpent / r.days)).toFixed(0), pressesPerDay: +mean(runs.map((r) => r.S.presses / r.days)).toFixed(0), weightedPressesPerInk: +mean(runs.map((r) => r.S.weightedPresses / r.S.inkSpent)).toFixed(3), inkOutPerDay: +mean(runs.map((r) => r.S.inkOut / r.days)).toFixed(1), parcelsPerDay: +mean(runs.map((r) => r.S.parcels / r.days)).toFixed(1), albumOwnedAtSeasonEnd: +mean(runs.flatMap((r) => r.albumStats.slice(1).map((a) => a.owned))).toFixed(1), albumCompletionRate: +mean(runs.flatMap((r) => r.albumStats.slice(1).map((a) => (a.owned === 108 ? 1 : 0)))).toFixed(2), eventShare: Object.fromEntries(Object.entries(cat).map(([k, c]) => [k, { stepsClaimed: +(c.share / c.n).toFixed(2), fullLadder: +(c.full / c.n).toFixed(2) }])), inkPerDayBySource: per(r0.src), cuPerDayBySource: per(r0.cuSrc), companionXp: r0.S.xp };
    out[p.id] = o;
    const b = eco.simulation.bands; if (b) { const chk = (name, v, [lo, hi]) => { const ok = v !== null && v >= lo && v <= hi; if (!ok) fails++; (o.checks ||= []).push(`${ok ? 'PASS' : 'FAIL'} ${name}: ${v} in [${lo}, ${hi}]`); };
      for (const [k, band] of Object.entries(b.pageDay)) if (band[p.id]) chk(`page ${k} finished (day)`, o.pages[k]?.day ?? null, band[p.id]); chk('page 1 active minutes', o.pages[1].activeMin, b.page1ActiveMinutes); chk('energy-out moments per day', o.inkOutPerDay, b.inkOutPerDay[p.id]); chk('parcels per day', o.parcelsPerDay, b.parcelsPerDay[p.id]); chk('Stamps owned at season end', o.albumOwnedAtSeasonEnd, b.albumOwned[p.id]); chk('track steps claimed', o.eventShare.token_track.stepsClaimed, b.trackStepsClaimed[p.id]); chk('weighted presses per Ink', o.weightedPressesPerInk, b.pressesPerInk); }
  }
  if (args.includes('--json')) console.log(JSON.stringify(out, null, 1)); else for (const [k, o] of Object.entries(out)) { console.log('\n## ' + k); for (const [a, b] of Object.entries(o)) if (a === 'checks') b.forEach((c) => console.log('  ' + c)); else console.log(' ', a, JSON.stringify(b)); }
  if (eco.simulation.bands) console.log(`\nSimulation checks: ${fails ? fails + ' FAILED' : 'all passed'}`);
  if (args.includes('--check') && fails) process.exit(1);
}
