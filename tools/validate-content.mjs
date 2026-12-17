#!/usr/bin/env node
// Validates content/ against docs/DATA_CONTRACT.md. No dependencies.
// Usage: node tools/validate-content.mjs   (exit code 1 if there is any error)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = []; let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) errors.push(msg); return !!cond; };
const FILES = ['vocab', 'themes', 'slot', 'economy', 'progression', 'rivals', 'cards', 'chests', 'companions', 'social', 'events', 'liveops_calendar', 'daily', 'shop', 'tutorial', 'notifications', 'audio_manifest', 'art_manifest', 'procedural_art', 'cosmetics', 'strings/en'];
const D = {};
for (const f of FILES) { try { D[f] = JSON.parse(fs.readFileSync(path.join(root, 'content', f + '.json'), 'utf8')); checks++; } catch (e) { errors.push(`${f}.json: ${e.message}`); } }
if (Object.keys(D).length !== FILES.length) finish();
for (const f of FILES) if (f !== 'strings/en') ok(D[f].version === 1, `${f}.json: version must be 1`);
const V = D.vocab, EN = D['strings/en'], HEX = /^#[0-9A-F]{6}$/i, ID = /^[a-z0-9]+(_[a-z0-9]+)*$/;
const uniq = (list, what) => { const s = new Set(); for (const x of list) { ok(!s.has(x), `duplicate ${what}: ${x}`); s.add(x); } return s; };
const isStr = (o, keys, at) => keys.forEach((k) => ok(typeof o[k] === 'string' && o[k].trim().length > 0, `${at}: ${k} must be a non-empty string`));
const isNum = (o, keys, at) => keys.forEach((k) => ok(typeof o[k] === 'number' && Number.isFinite(o[k]), `${at}: ${k} must be a number`));
const max = (s, n, at) => ok(typeof s === 'string' && s.length <= n, `${at}: longer than ${n} (${s?.length})`);
const words = (s) => s.trim().split(/\s+/).length;
// ---- placeholders anywhere in player text or docs
const bad = /\b(TBD|TODO|lorem ipsum|FIXME|placeholder text)\b|and so on|similar to above|undefined|\bNaN\b/i;
(function walk(o, at) { if (typeof o === 'string') ok(!bad.test(o), `${at}: placeholder text "${o.slice(0, 60)}"`); else if (o && typeof o === 'object') for (const k in o) walk(o[k], `${at}.${k}`); })(D, 'content');
// ---- id sets
const chestIds = uniq(D.chests.chests.map((c) => c.id), 'chest id'), eventIds = uniq(D.events.eventTypes.map((e) => e.id), 'event id'), foodIds = uniq(D.companions.foods.map((f) => f.id), 'food id'), compIds = uniq(D.companions.companions.map((c) => c.id), 'companion id');
const allCards = D.cards.albums.flatMap((a) => a.sets.flatMap((s) => s.cards)), cardIds = uniq(allCards.map((c) => c.id), 'card id'), cosIds = uniq(D.cosmetics.cosmetics.map((c) => c.id), 'cosmetic id'), cosAll = new Set([...cosIds, ...Object.keys(D.cosmetics.aliases)]);
const mgIds = uniq(D.events.minigames.map((m) => m.id), 'minigame id'), motifs = uniq(V.motif, 'motif'), symIds = uniq(D.slot.symbols.map((s) => s.id), 'symbol id'), outIds = uniq(D.slot.outcomes.map((o) => o.id), 'outcome id'), prodIds = uniq(D.shop.products.map((p) => p.id), 'product id'), stepIds = uniq(D.tutorial.steps.map((s) => s.id), 'tutorial step id');
const metric = (m, at) => ok(V.metric[m], `${at}: unknown metric ${m}`);
function reward(r, at) {
  const pos = (k) => ok(typeof r[k] === 'number' && r[k] > 0, `${at}: ${r.type}.${k} must be positive`);
  switch (r?.type) {
    case 'coins': return pos('cu'); case 'energy': case 'shield': case 'fold': case 'scraps': return pos('amount') && ok(Number.isInteger(r.amount), `${at}: ${r.type} must be whole`);
    case 'chest': return ok(chestIds.has(r.chestId), `${at}: unknown chest ${r.chestId}`);
    case 'card': return ok((r.cardId && cardIds.has(r.cardId)) || (r.minRarity >= 1 && r.minRarity <= 5), `${at}: bad card reward`);
    case 'companion_food': pos('amount'); return ok(foodIds.has(r.foodId), `${at}: unknown food ${r.foodId}`);
    case 'companion_xp': pos('amount'); return ok(!r.companionId || compIds.has(r.companionId), `${at}: unknown companion`);
    case 'event_token': pos('amount'); return ok(eventIds.has(r.eventTypeId), `${at}: unknown event`);
    case 'boost': pos('durationSec'); return ok(eventIds.has(r.boostId), `${at}: unknown boost`);
    case 'cosmetic': return ok(cosAll.has(r.cosmeticId), `${at}: unknown cosmetic ${r.cosmeticId}`);
    case 'card_pick': return ok(r.maxRarity >= 1 && r.maxRarity <= 5 && typeof r.gildedAllowed === 'boolean', `${at}: bad card_pick`);
    default: ok(false, `${at}: unknown reward type ${JSON.stringify(r)}`);
  }
}
const isReward = (o) => o && typeof o === 'object' && typeof o.type === 'string' && ('cu' in o || 'amount' in o || 'chestId' in o || 'cosmeticId' in o || 'cardId' in o || 'minRarity' in o || 'maxRarity' in o || 'boostId' in o || 'foodId' in o);
for (const f of ['slot', 'economy', 'chests', 'cards', 'social', 'events', 'daily', 'shop', 'tutorial']) (function walk(o, at) { if (isReward(o)) reward(o, at); else if (o && typeof o === 'object') for (const k in o) walk(o[k], `${at}.${k}`); })(D[f], f);
// ---- vocab
for (const [k, n] of Object.entries({ biome: 26, era: 10, mood: 20, silhouette: 32, material: 40, musicMood: 18, ambience: 21 })) { ok(Object.keys(V[k]).length === n, `vocab.${k}: expected ${n} terms`); for (const [t, d] of Object.entries(V[k])) { ok(ID.test(t), `vocab.${k}: bad term ${t}`); ok(d.length > 5 && !d.includes('\n'), `vocab.${k}.${t}: needs a one-line definition`); } }
// ---- themes
{
  const { worlds, themes } = D.themes; ok(worlds.length === 25, 'themes: expected 25 worlds'); ok(themes.length === 300, `themes: expected 300, got ${themes.length}`);
  uniq(worlds.map((w) => w.id), 'world id'); uniq(themes.map((t) => t.id), 'theme id'); uniq(themes.map((t) => t.name.toLowerCase()), 'theme name');
  const B = themes.flatMap((t) => t.buildings); ok(B.length === 1500, 'expected 1500 landmarks'); uniq(B.map((b) => b.id), 'building id'); uniq(B.map((b) => b.name.toLowerCase()), 'landmark name'); uniq(B.map((b) => b.artPrompt), 'landmark artPrompt'); uniq(themes.map((t) => t.backgroundPrompt), 'backgroundPrompt'); uniq(themes.map((t) => t.lore), 'lore');
  worlds.forEach((w, i) => { const at = w.id; isStr(w, ['id', 'name', 'description', 'storyBeat'], at); ok(w.id.startsWith(`w${String(i + 1).padStart(2, '0')}_`), `${at}: id prefix`); ok(w.themeRange[0] === i * 12 + 1 && w.themeRange[1] === i * 12 + 12, `${at}: themeRange`); ok(cosIds.has(w.finaleRewardCosmeticId), `${at}: finale cosmetic`); for (const k of ['introScene', 'outroScene']) { ok(w[k]?.length >= 3 && w[k].length <= 5, `${at}: ${k} needs 3–5 frames`); w[k].forEach((f, j) => ok(f.frame === j + 1 && f.text.length > 10, `${at}.${k}: frame ${j + 1}`)); } });
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), dist = (a, b) => Math.hypot(...rgb(a).map((x, i) => x - rgb(b)[i])), lum = (h) => { const [r, g, b] = rgb(h).map((x) => ((x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  themes.forEach((t, i) => {
    const at = t.id; ok(t.index === i + 1, `${at}: index`); ok(t.id.startsWith(`t${String(i + 1).padStart(3, '0')}_`) && ID.test(t.id), `${at}: id format`); ok(t.worldId === worlds[Math.floor(i / 12)].id, `${at}: worldId`);
    isStr(t, ['name', 'tagline', 'lore', 'backgroundPrompt'], at); max(t.name, 22, at + '.name'); max(t.tagline, 60, at + '.tagline'); max(t.lore, 300, at + '.lore');
    ok(V.biome[t.biome], `${at}: biome ${t.biome}`); ok(V.era[t.era], `${at}: era ${t.era}`); ok(V.musicMood[t.musicMood], `${at}: musicMood`); ok(V.ambience[t.ambience], `${at}: ambience`); ok(t.mood.length >= 2 && t.mood.length <= 4 && t.mood.every((m) => V.mood[m]), `${at}: mood`);
    if (i) ok(themes[i - 1].biome !== t.biome, `${at}: same biome as the previous theme`);
    ok(t.artTier === (t.index <= 20 || t.index % 10 === 0 ? 'hero' : 'standard'), `${at}: artTier`);
    const P = t.palette, K = ['skyTop', 'skyBottom', 'ground', 'primary', 'secondary', 'accent', 'ink']; ok(Object.keys(P).length === 7 && K.every((k) => HEX.test(P[k])), `${at}: palette`); ok(lum(P.ink) <= 0.05, `${at}: ink too light`); ok(dist(P.primary, P.secondary) >= 60 && dist(P.primary, P.ground) >= 50 && dist(P.accent, P.ground) >= 70, `${at}: palette contrast`);
    ok(t.buildings.length === 5, `${at}: needs 5 buildings`); ok(new Set(t.buildings.map((b) => b.silhouette)).size >= 4, `${at}: needs 4 different silhouettes`); ok(t.buildings[2].footprint === 'large', `${at}: slot 3 must be large`);
    t.buildings.forEach((b, j) => { const a = b.id; ok(a === `${t.id.slice(0, 4)}_b${j + 1}` && b.slot === j + 1, `${a}: id or slot`); isStr(b, ['name', 'description', 'artPrompt'], a); max(b.name, 24, a + '.name'); max(b.description, 120, a + '.description'); ok(V.silhouette[b.silhouette], `${a}: silhouette`); ok(['small', 'medium', 'large'].includes(b.footprint), `${a}: footprint`); ok(b.motifs.length >= 2 && b.motifs.length <= 4 && b.motifs.every((m) => motifs.has(m)), `${a}: motifs`); ok(b.materials.length >= 1 && b.materials.length <= 3 && b.materials.every((m) => V.material[m]), `${a}: materials`); ok(words(b.artPrompt) >= 15, `${a}: artPrompt too short`); });
  });
  ok(themes.filter((t) => t.artTier === 'hero').length >= 48, 'fewer than 48 hero themes');
}
// ---- slot
{
  const s = D.slot, roles = new Set(s.symbols.map((x) => x.role)); for (const r of ['coin_s', 'coin_m', 'coin_l', 'attack', 'raid', 'shield', 'energy', 'fold', 'topsy']) ok(roles.has(r), `slot: no symbol with role ${r}`);
  for (const o of s.outcomes) { ok(o.weight > 0, `${o.id}: weight`); ok(o.reels.length === 3 && o.reels.every((r) => symIds.has(r)), `${o.id}: reels`); ok(!o.action || ['attack', 'raid', 'topsy'].includes(o.action), `${o.id}: action`); ok(o.rewards.length || o.action, `${o.id}: pays nothing`); if (new Set(o.reels).size > 1) ok(o.rewards.some((r) => r.type === 'coins' && r.cu >= s.rules.minCoinsCuPerPress), `${o.id}: below the minimum payout`); const sq = o.reels.filter((r) => r === 'sym_crease').length; if (sq && sq < 3) ok(o.rewards.some((r) => r.type === 'fold' && r.amount === sq), `${o.id}: folds do not match its squares`); }
  uniq(s.outcomes.map((o) => [...o.reels].sort().join()), 'outcome combination'); for (const x of symIds) ok(s.outcomes.some((o) => o.reels.every((r) => r === x)), `slot: no triple for ${x}`);
  s.betLevels.forEach((b, i) => { ok(i === 0 ? b.multiplier === 1 && b.minEnergy === 0 : b.multiplier > s.betLevels[i - 1].multiplier && b.minEnergy > s.betLevels[i - 1].minEnergy, 'slot: betLevels order'); ok(s.betUnlockTheme[b.multiplier] >= 1, `slot: betUnlockTheme ${b.multiplier}`); });
  s.ftueScript.forEach((f, i) => ok(f.spinIndex === i + 1 && outIds.has(f.outcomeId), `slot: ftueScript ${i + 1}`)); const at = (id) => s.ftueScript.find((f) => f.outcomeId === id)?.spinIndex; ok(at('out_weight3') < at('out_plane3') && at('out_plane3') < at('out_flap3') && s.ftueScript[29]?.outcomeId === 'out_crumple3', 'slot: FTUE order');
}
// ---- economy
{
  const e = D.economy, sum = (a) => a.reduce((x, y) => x + y, 0), near = (a, b) => Math.abs(a - b) < 1e-9; ok(near(sum(e.landmarkCost.slotShare), 1), 'economy: slotShare must sum to 1'); ok(near(sum(e.landmarkCost.levelShare), 1), 'economy: levelShare must sum to 1');
  ok(e.coinUnit.table.length === 300 && e.landmarkCost.totalCuTable.length === 300, 'economy: tables need 300 entries'); e.coinUnit.table.forEach((x, i) => ok(x > 0 && (i === 0 || x > e.coinUnit.table[i - 1]), `economy: coinUnit ${i + 1} not rising`)); for (const o of e.landmarkCost.overrides) ok(e.landmarkCost.totalCuTable[o.themeIndex - 1] === o.totalCu, `economy: override ${o.themeIndex}`);
  ok(e.levels.reduce((a, l) => a + l.stars, 0) * 5 === e.starsPerPage, 'economy: starsPerPage'); const c = e.caper; ok(c.grid[0] * c.grid[1] === c.flaps, 'economy: caper grid'); for (const v of c.covers) ok(1 + v.bigCount + v.smallCount + v.creakCount === c.flaps, `economy: cover ${v.id} does not fill the grid`); ok(c.covers.some((v) => v.id === c.defaultCover), 'economy: defaultCover');
  for (const d of e.prank.doodles) ok(cosIds.has('doodle_' + d), `economy: doodle ${d}`); for (const p of e.foldlings.patterns) ok(motifs.has(p.motif) && (p.rewards.length || p.action), `economy: pattern ${p.id}`); ok(e.simulation.personas.length === 3 && e.simulation.personas.every((p) => !p.weeklyProductId || prodIds.has(p.weeklyProductId)), 'economy: personas');
  for (const k of ['energy', 'shield']) e[k].capByTheme.forEach((r, i, a) => ok(i === 0 ? r.fromTheme === 1 : r.fromTheme > a[i - 1].fromTheme, `economy: ${k}.capByTheme order`));
}
// ---- progression and tutorial
for (const f of D.progression.features) { isStr(f, ['featureId', 'trigger', 'name', 'why', 'introStepId'], 'progression'); ok(stepIds.has(f.introStepId), `progression: no tutorial step ${f.introStepId}`); }
uniq(D.progression.features.map((f) => f.featureId), 'feature'); const feats = new Set(D.progression.features.map((f) => f.featureId));
for (const s of D.tutorial.steps) { ok(feats.has(s.featureId), `${s.id}: unknown feature ${s.featureId}`); ok(s.textKeys.length >= 1 && s.textKeys.length <= D.tutorial.rules.maxBubblesPerStep, `${s.id}: bubble count`); for (const k of s.textKeys) if (ok(EN[k], `${s.id}: missing string ${k}`)) max(EN[k], D.tutorial.rules.maxBubbleChars, k); }
// ---- chests, cards, companions, cosmetics
for (const c of D.chests.chests) { const t = [1, 2, 3, 4, 5].reduce((a, r) => a + c.odds[r], 0); ok(c.cards === 0 ? t === 0 : Math.abs(t - 100) < 1e-6, `${c.id}: odds sum to ${t}`); ok(c.cards > 0 || c.extras.length > 0, `${c.id}: empty parcel`); }
for (const b of D.chests.scrapBench) ok(b.cost > 0 && b.weeklyLimit > 0, `${b.id}: cost or limit`);
ok(D.cards.albums.length >= 2, 'cards: at least 2 albums'); uniq(allCards.map((c) => c.name.toLowerCase()), 'card name');
for (const a of D.cards.albums) { ok(a.sets.length === 12, `${a.id}: needs 12 sets`); for (const r of [1, 2, 3, 4, 5]) ok(a.sets.some((s) => s.cards.some((c) => c.rarity === r)), `${a.id}: no ${r}-star card`); for (const s of a.sets) { ok(s.cards.length === 9, `${s.id}: needs 9 cards`); ok(s.rewards.length > 0, `${s.id}: no reward`); for (const c of s.cards) { max(c.flavor, 80, c.id); max(c.name, 24, c.id); ok(c.rarity >= 1 && c.rarity <= 5 && typeof c.golden === 'boolean' && words(c.artPrompt) >= 10, `${c.id}: fields`); } } }
for (const c of D.companions.companions) ok(c.ability.valueByLevel.length === D.companions.levelCap && feats.has('companion_' + c.id.slice(5)), `${c.id}: ability table or feature`); ok(D.companions.xpToReachLevel.length === D.companions.levelCap, 'companions: xp table');
for (const c of D.cosmetics.cosmetics) ok(D.cosmetics.kinds[c.kind] && c.source, `${c.id}: kind or source`);
// ---- events and minigames
{
  const E = D.events.eventTypes, arch = {}; ok(E.length >= 32, `events: expected 32+, got ${E.length}`); ok(D.events.minigames.length >= 8, 'events: expected 8+ minigames'); uniq(E.map((e) => e.name.toLowerCase()), 'event name');
  for (const e of E) { isStr(e, ['name', 'tagline', 'rules'], e.id); ok(V.eventArchetype[e.archetype], `${e.id}: archetype ${e.archetype}`); arch[e.archetype] = 1; isNum(e, ['durationSec', 'unlockTheme'], e.id); ok(HEX.test(e.ui.accent) && words(e.ui.bannerPrompt) >= 8 && e.ui.iconPrompt, `${e.id}: ui`); e.sources.forEach((s) => { metric(s.metric, e.id); ok(s.amount > 0, `${e.id}: source amount`); }); ok(!e.token || motifs.has(e.token.motif), `${e.id}: token motif`); if (e.milestones.length) ok(e.token && e.sources.length, `${e.id}: ladder without token or sources`); e.milestones.forEach((m, i) => ok(m.step === i + 1 && m.rewards.length && m.tokens > (i ? e.milestones[i - 1].tokens : 0), `${e.id}: milestone ${i + 1}`)); if (e.archetype === 'minigame') ok(mgIds.has(e.minigameId), `${e.id}: minigameId`); if (e.params.ranks) { let n = 1; for (const r of e.params.ranks) { ok(r.from === n, `${e.id}: ranks have a gap`); n = r.to + 1; } ok(n - 1 === e.params.participants, `${e.id}: ranks do not cover all places`); } if (e.params.premiumProductId) ok(prodIds.has(e.params.premiumProductId), `${e.id}: premium product`); if (e.params.symbolId) ok(symIds.has(e.params.symbolId), `${e.id}: symbolId`); if (e.params.outcomeId) ok(outIds.has(e.params.outcomeId), `${e.id}: outcomeId`); ok(e.milestones.length || Object.keys(e.params).length, `${e.id}: has neither ladder nor params`); }
  for (const a of Object.keys(V.eventArchetype)) ok(arch[a], `events: no event for archetype ${a}`); uniq(D.events.minigames.map((m) => m.mechanic), 'minigame mechanic');
  for (const m of D.events.minigames) { isStr(m, ['name', 'mechanic', 'family', 'delight', 'scene', 'controls'], m.id); isNum(m, ['averageScore', 'averageRewardCu', 'playSeconds'], m.id); ok(eventIds.has(m.eventTypeId) && m.rules.length >= 4 && Object.keys(m.params).length, `${m.id}: rules, params or event`); }
}
// ---- calendar, hour by hour over the full rotation
{
  const c = D.liveops_calendar, Ev = Object.fromEntries(D.events.eventTypes.map((e) => [e.id, e])), mod = (a, b) => ((a % b) + b) % b, T0 = Date.parse(c.epoch) / 1000; ok(new Date(T0 * 1000).getUTCDay() === 1, 'calendar: epoch must be a Monday');
  let refs = true; for (const s of c.weeklyTemplate) for (const r of s.rotation) if (r && !ok(Ev[r], `calendar: ${s.id} uses unknown event ${r}`)) refs = false; for (const r of c.dailyBoosts.list) if (!ok(Ev[r]?.archetype === 'boost', `calendar: daily boost ${r}`)) refs = false;
  if (refs) { const weeks = 72, d0 = Date.parse(c.dailyBoosts.dayEpoch) / 1000, seen = new Set(['evt_library_card']); let lo = 99, hi = 0, dup = 0, tracks = 0; const weekend = new Set();
    for (let h = 0; h < weeks * 168; h++) { const now = T0 + h * 3600 + 1, w0 = Math.floor((now - T0) / 604800), on = []; for (const w of [w0 - 1, w0]) for (const s of c.weeklyTemplate) { const id = s.rotation[mod(w, s.rotation.length)]; if (!id) continue; const st = T0 + w * 604800 + s.startHour * 3600; if (now >= st && now < st + Ev[id].durationSec) on.push(id); } const d = Math.floor((now - d0) / 86400), hr = mod(now - d0, 86400) / 3600; c.dailyBoosts.windowsStartHourOfDayUtc.forEach((x, n) => { if (hr >= x && hr < x + c.dailyBoosts.durationHours) on.push(c.dailyBoosts.list[mod(3 * d + n, c.dailyBoosts.list.length)]); });
      on.forEach((x) => seen.add(x)); if (h > 24) { lo = Math.min(lo, on.length); hi = Math.max(hi, on.length); } if (new Set(on).size !== on.length) dup++; if (on.filter((x) => Ev[x].archetype === 'token_track').length > c.rules.trackLimit) tracks++; if (mod(h + 8, 168) >= 120 && on.some((x) => Ev[x].archetype === 'minigame')) weekend.add(Math.floor((h + 8) / 168)); }
    ok(lo >= c.rules.concurrentMin && hi <= c.rules.concurrentMax, `calendar: ${lo}–${hi} concurrent events`); ok(!dup, `calendar: the same event runs twice in ${dup} hours`); ok(!tracks, `calendar: two token tracks overlap in ${tracks} hours`); ok(weekend.size >= weeks, `calendar: weekends without a minigame (${weekend.size}/${weeks})`); for (const id of eventIds) ok(seen.has(id), `calendar: ${id} is never scheduled`); }
  const md = /^(0[1-9]|1[0-2])-([0-2]\d|3[01])$/, days = new Map(); for (const o of c.seasonalOverlays) { ok(md.test(o.from) && md.test(o.to), `${o.id}: dates`); ok(motifs.has(o.decorMotif), `${o.id}: decorMotif`); ok(o.reskins.length >= 3, `${o.id}: needs 3 reskins`); o.reskins.forEach((r) => ok(Ev[r.eventTypeId] && (!r.token || Ev[r.eventTypeId].token), `${o.id}: reskin ${r.eventTypeId}`)); for (let d = Date.UTC(2028, 0, 1); d < Date.UTC(2029, 0, 1); d += 864e5) { const x = new Date(d).toISOString().slice(5, 10); if (o.from <= o.to ? x >= o.from && x <= o.to : x >= o.from || x <= o.to) { ok(!days.has(x), `calendar: overlays ${days.get(x)} and ${o.id} overlap on ${x}`); days.set(x, o.id); } } }
  for (const a of c.albumSeasons.albums) ok(D.cards.albums.some((x) => x.id === a), `calendar: album ${a}`); for (const p of c.passSeasons.seasons) ok(cosIds.has(p.pressSkinId) && cosIds.has(p.frameId), `${p.id}: cosmetics`);
}
// ---- daily
{
  const d = D.daily; ok(d.fortuneFolder.table.reduce((a, x) => a + x.weight, 0) === 100, 'daily: fortune weights must sum to 100'); ok(d.fortuneFolder.table.length === d.fortuneFolder.flaps, 'daily: fortune flaps'); ok(d.fortuneFolder.streak.bonusByRibbons.length === d.fortuneFolder.streak.maxRibbons + 1, 'daily: ribbon table'); ok(d.loginCalendar.days.length === d.loginCalendar.lengthDays, 'daily: calendar length');
  ok(d.errands.pool.length >= 40, 'daily: 40+ errands'); uniq(d.errands.pool.map((q) => q.id), 'errand id'); for (const q of d.errands.pool) { metric(q.metric, q.id); ok(q.target > 0 && [1, 2, 3].includes(q.tier) && q.rewards.length, `${q.id}: fields`); } for (const t of [1, 2, 3]) ok(d.errands.pool.filter((q) => q.tier === t && q.minTheme <= 12).length >= 3, `daily: too few tier ${t} errands by page 12`); ok(d.errands.pool.filter((q) => q.minTheme <= d.errands.unlockTheme).length >= d.errands.perDay, 'daily: too few errands at unlock');
  const L = d.achievements.list; ok(L.length >= 60, 'daily: 60+ achievements'); uniq(L.map((a) => a.id), 'achievement id'); const last = {}; for (const a of L) { metric(a.metric, a.id); ok(!last[a.groupId] || a.target > last[a.groupId], `${a.id}: target must rise`); last[a.groupId] = a.target; }
}
// ---- social, rivals, shop, notifications
for (const s of D.social.clubs.weeklyGoal.pointSources) metric(s.metric, 'social'); D.social.clubs.weeklyGoal.tiers.forEach((t, i, a) => ok(i === 0 || t.points > a[i - 1].points, 'social: tier order'));
ok(D.rivals.names.length >= 300, `rivals: 300+ names, got ${D.rivals.names.length}`); uniq(D.rivals.names, 'rival name'); ok(D.rivals.clubNames.length >= 60, 'rivals: 60+ club names'); uniq(D.rivals.clubNames, 'club name'); for (const p of D.rivals.personalities) ok(cosIds.has(p.doodle) && p.paperweightChance < 0.7, `rivals: ${p.id}`);
ok(D.shop.mode === 'sandbox' && /TEST MODE/.test(D.shop.testModeLabel), 'shop: must be sandbox'); for (const p of D.shop.products) { isNum(p, ['usdReference', 'unlockTheme'], p.id); ok(p.grants.length || D.shop.goldPassGrant[p.id] || p.id === D.shop.dripTray.productId, `${p.id}: grants nothing`); } for (const t of D.shop.triggers) ok(prodIds.has(t.productId), `${t.id}: product`);
{ const n = D.notifications; ok(n.list.length >= 40, 'notifications: 40+'); uniq(n.list.map((x) => x.id), 'notification id'); ok(n.rules.maxPerDay <= 3, 'notifications: at most 3 per day'); const cats = new Set(n.categories.map((c) => c.id)); for (const x of n.list) ok(cats.has(x.category) && n.triggers[x.trigger] && x.body.length <= 100 && x.title.length <= 40, `${x.id}: fields`); for (const t in n.triggers) ok(n.list.some((x) => x.trigger === t), `notifications: no text for ${t}`); }
// ---- audio, art, procedural
const sfx = uniq(D.audio_manifest.sfx.map((s) => s.id), 'sfx id'); ok(sfx.size >= 90, 'audio: 90+ sfx'); for (const s of D.audio_manifest.sfx) ok(s.usedFor && s.recipe.layers.length && s.recipe.layers.every((l) => ['sine', 'triangle', 'square', 'sawtooth', 'noise'].includes(l.wave) && l.freqStart > 0 && l.freqEnd > 0 && l.gain > 0 && l.gain <= 1 && [l.attackMs, l.holdMs, l.decayMs].every((x) => x >= 0)), `${s.id}: recipe`);
for (const m in V.musicMood) ok(D.audio_manifest.music.some((x) => x.id === m), `audio: no music for ${m}`); for (const m in V.ambience) ok(D.audio_manifest.ambience.some((x) => x.id === m), `audio: no ambience ${m}`); { const p = new Set(D.audio_manifest.patches.map((x) => x.id)); for (const m of [...D.audio_manifest.music, ...D.audio_manifest.specialMusic]) ok(m.fallback.patches.every((x) => p.has(x)), `${m.id}: patch`); }
{
  const A = D.art_manifest.assets; uniq(A.map((a) => a.id), 'art id'); uniq(A.map((a) => a.path), 'art path'); ok(D.art_manifest.styleSuffix.length > 50, 'art: styleSuffix'); const byPath = new Set(A.map((a) => a.path));
  for (const a of A) ok(a.prompt && a.size.length === 2 && a.size.every((n) => n > 0) && typeof a.transparent === 'boolean' && ['P0', 'P1', 'P2'].includes(a.priority) && ['chatgpt', 'api', 'procedural'].includes(a.source) && (a.category === 'style_reference' || D.art_manifest.templates[a.category]), `${a.id}: art fields`);
  for (const t of D.themes.themes) { ok(byPath.has(`assets/themes/${t.id}/background.webp`), `art: no background for ${t.id}`); for (const b of t.buildings) ok(byPath.has(`assets/themes/${t.id}/${b.id}.webp`), `art: no asset for ${b.id}`); } for (const c of allCards) ok(byPath.has(`assets/stamps/${c.id}.webp`), `art: no asset for ${c.id}`);
  const icon = A.find((a) => a.id === 'master_app_icon'); ok(icon && !icon.transparent && icon.size[0] === 1024 && icon.size[1] === 1024, 'art: app icon must be 1024 x 1024 and opaque');
  const P = D.procedural_art; for (const m of motifs) ok(/^M/.test(P.motifs[m] || '') && !/NaN|undefined/.test(P.motifs[m]), `procedural: motif ${m}`); for (const k in V.silhouette) ok(P.silhouettes[k]?.ops.length >= 4, `procedural: silhouette ${k}`); for (const k in V.material) ok(P.materials[k], `procedural: material ${k}`); for (const k in V.biome) ok(P.biomes[k]?.props.every((m) => motifs.has(m)), `procedural: biome ${k}`); for (const k in V.era) ok(P.eraTrim[k], `procedural: era ${k}`);
}
// ---- strings and docs
for (const [k, v] of Object.entries(EN)) ok(/^[a-z]+\.[a-z0-9_.]+$/.test(k) && typeof v === 'string' && v.length > 0, `strings: ${k}`); ok(Object.keys(EN).filter((k) => k.startsWith('tip.')).length >= 60, 'strings: 60+ tips');
{
  const doc = (f) => { const p = path.join(root, 'docs', f); return ok(fs.existsSync(p), `docs/${f} is missing`) ? fs.readFileSync(p, 'utf8') : ''; };
  const names = ['00_PROJECT_CHARTER.md', '01_GDD.md', '02_ECONOMY.md', '03_UI_UX_SPEC.md', '04_BRAND_BOOK.md', '05_ART_DIRECTION.md', '06_AUDIO_DIRECTION.md', '07_LIVEOPS_PLAN.md', '08_COMPLIANCE.md', '09_ART_PROMPTS_CHATGPT.md', 'DATA_CONTRACT.md', 'CODEX_HANDOFF.md', 'DECISIONS.md', 'HUMAN_TODO.md', 'BIBLE_PROGRESS.md'], T = Object.fromEntries(names.map((n) => [n, doc(n)]));
  for (const n of names.slice(1)) ok(!/\{\{|\bTBD\b|\bundefined\b|\bNaN\b|and so on|similar to above/.test(T[n]), `docs/${n}: placeholder left`);
  const ui = T['03_UI_UX_SPEC.md'], used = new Set(ui.match(/sfx_[a-z0-9_]+/g)); for (const s of used) ok(sfx.has(s), `UI spec: unknown sound ${s}`); for (const s of sfx) ok(used.has(s), `UI spec: sound ${s} is not used`);
  const groups = new Set(Object.keys(EN).map((k) => k.split('.')[0])), refs = [...ui.matchAll(/`([a-z]+)\.(\*|[a-z0-9_.]+)`/g)].filter((m) => m[0] !== '`ui.accent`' && !/json|md`$/.test(m[0])); for (const [, g, k] of refs) ok(k === '*' ? groups.has(g) : EN[`${g}.${k}`], `UI spec: missing string ${g}.${k}`); for (const g of groups) ok(refs.some((r) => r[1] === g), `UI spec: string group ${g} is not used`);
  // numbers quoted in the GDD must match the data
  const g = T['01_GDD.md'], e = D.economy, n = (x) => x.toLocaleString('en-US'), has = (s) => ok(g.includes(s), `GDD does not contain "${s}"`);
  has(`1 drop every ${e.energy.regenSeconds / 60} minutes`); has(`New players start with ${e.start.energy} Ink, ${e.start.coinsCu} CU`); has(`one of ${D.slot.outcomes.length} outcomes`); has(`after ${D.slot.rules.mercy.maxPressesWithoutTriple} presses without a triple`); has(`| Flop | ${e.prank.successCu} CU |`); has(`${e.prank.blockedCu} CU |`); has(`× ${e.prank.revengeMultiplier} |`); has(`Smoothing costs ${e.repair.costFraction * 100}%`); has(`the next **${D.slot.topsy.freePresses} presses are free**`.replace('the', 'The')); has(`5 in ${D.slot.outcomes.reduce((a, o) => a + o.weight, 0)} presses`); has(`Page 1 costs ${n(e.landmarkCost.totalCuTable[0])} CU`); has(`page 10 costs ${n(e.landmarkCost.totalCuTable[9])}`); has(`page 100 costs ${n(e.landmarkCost.totalCuTable[99])}`); has(`${D.daily.achievements.list.length} ribbons in ${new Set(D.daily.achievements.list.map((a) => a.groupId)).size} families`); has(`pool of ${D.daily.errands.pool.length}`); has(`list of ${D.rivals.names.length}`); has(`**${e.bookmarks.cuPerHour} CU per hour**`); has(`covers ${e.crisp.windowFraction * 100}% of the track`);
  for (const c of e.caper.covers) has(`| ${c.name} | ${c.motherLodeCu} | ${c.bigCu} × ${c.bigCount} | ${c.smallCu} × ${c.smallCount} | ${c.creakCount} |`); for (const b of D.slot.betLevels.slice(1)) has(n(b.minEnergy)); for (const p of e.foldlings.patterns) has(`| ${p.name} | ${p.folds} | page ${p.unlockTheme} |`); const [bl, sn, ma] = D.companions.companions; has(`Every ${bl.ability.valueByLevel[0]}th → every ${bl.ability.valueByLevel[14]}th`); has(`+${sn.ability.valueByLevel[0] * 100}% → +${sn.ability.valueByLevel[14] * 100}%`); has(`${ma.ability.valueByLevel[0] * 100}% → ${ma.ability.valueByLevel[14] * 100}%`); const bench = Object.fromEntries(D.chests.scrapBench.map((b) => [b.id, b.cost])); has(`${bench.bench_pick_common} Scraps for up to 3 stars, ${bench.bench_pick_rare} for 4 stars, ${bench.bench_pick_epic} for 5 stars, ${bench.bench_pick_gilded} for a Gilded one`); has(`**Scraps**: ${[1, 2, 3, 4].map((r) => D.chests.scrapValues[r]).join(', ')} and ${D.chests.scrapValues[5]}`);
  for (const p of T['08_COMPLIANCE.md'] ? ['no_gambling'] : []) ok(T['08_COMPLIANCE.md'].includes(EN['odds.' + p]), 'compliance: gambling statement differs from the string');
  ok(fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8') === fs.readFileSync(path.join(root, 'CLAUDE.md'), 'utf8'), 'AGENTS.md and CLAUDE.md differ'); ok(fs.readFileSync(path.join(root, 'AGENTS.md'), 'utf8').split('\n').length <= 61, 'AGENTS.md is longer than 60 lines');
  for (const m of D.art_manifest.assets.filter((a) => a.source === 'chatgpt')) ok(T['09_ART_PROMPTS_CHATGPT.md'].includes(m.sourcePath), `art prompts: ${m.sourcePath} is missing`);
}
finish();
function finish() {
  if (errors.length) { console.error(errors.slice(0, 80).join('\n')); console.error(`\nFAILED: ${errors.length} errors in ${checks} checks`); process.exit(1); }
  const t = D.themes; console.log(`OK: 0 errors in ${checks} checks`); console.log(`themes ${t.themes.length}, landmarks ${t.themes.length * 5}, event types ${D.events.eventTypes.length}, minigames ${D.events.minigames.length}, cards ${allCards.length}, errands ${D.daily.errands.pool.length}, achievements ${D.daily.achievements.list.length}, strings ${Object.keys(EN).length}, sfx ${sfx.size}, art assets ${D.art_manifest.assets.length}`);
}
