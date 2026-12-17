// Reference renderer for the procedural art spec (docs/05_ART_DIRECTION.md).
// Draws theme pages as SVG from content/themes.json and content/procedural_art.json.
// Usage: node tools/procedural-reference.mjs [--themes 1,10,50] [--out docs/reference/procedural_sheet.html]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const { themes } = J('themes.json'), K = J('procedural_art.json');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i < 0 ? d : process.argv[i + 1]; };
const list = arg('--themes', '1,10,20,26,39,50,58,74,91,100,124,150,160,170,186,210,220,240,260,284,297,300').split(',').map(Number);
const W = 390, H = 560;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => '#' + a.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => hex(rgb(a).map((x, i) => x + (rgb(b)[i] - x) * t));
const light = (c, t) => mix(c, '#FFFFFF', t), dark = (c, t) => mix(c, '#000000', t);
const rnd = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let uid = 0;
const motif = (id, x, y, size, fill, extra = '') => `<path transform="translate(${(x - size / 2).toFixed(1)} ${(y - size / 2).toFixed(1)}) scale(${(size / 24).toFixed(3)})" d="${K.motifs[id]}" fill="${fill}" fill-rule="evenodd" ${extra}/>`;
function pattern(m, ink) {
  const { pattern: p, size: s, opacity: o } = K.materials[m]; if (p === 'none') return null; const id = 'p' + uid++, a = `stroke="${ink}" stroke-opacity="${o}" stroke-width="1" fill="none"`, f = `fill="${ink}" fill-opacity="${o}"`;
  const body = { vlines: `<path d="M1 0v${s}" ${a}/>`, hlines: `<path d="M0 1h${s}" ${a}/>`, grid: `<path d="M0 0h${s}M0 0v${s}" ${a}/>`, dots: `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 5}" ${f}/>`, speckle: `<circle cx="1" cy="1.500" r=".7" ${f}/><circle cx="${s * 0.7}" cy="${s * 0.6}" r=".6" ${f}/>`, diagonal: `<path d="M0 ${s}L${s} 0" ${a.replace('"1"', `"${s / 3}"`)}/>`, bricks: `<path d="M0 0h${s}M0 ${s / 2}h${s}M${s / 2} 0v${s / 2}M0 ${s / 2}v${s / 2}" ${a}/>`, blocks: `<path d="M0 0h${s}M0 ${s * 0.6}h${s}M${s * 0.4} 0v${s * 0.6}M${s * 0.8} ${s * 0.6}v${s * 0.4}" ${a}/>`, rivets: `<circle cx="2" cy="2" r="1.100" ${f}/><path d="M0 0h${s}" ${a}/>`, segments: `<path d="M0 0h${s}M${s / 2} 0v${s}" ${a}/>`, facets: `<path d="M0 ${s}L${s / 2} 0L${s} ${s}M0 ${s * 0.4}L${s} ${s * 0.8}" ${a}/>`, scales: `<path d="M0 0a${s / 2} ${s / 2} 0 0 0 ${s} 0" ${a}/>`, fan: `<path d="M${s / 2} ${s}L0 0M${s / 2} ${s}V0M${s / 2} ${s}L${s} 0" ${a}/>`, veins: `<path d="M0 4C${s / 3} ${s / 2} ${s / 2} 0 ${s} ${s * 0.7}" ${a}/>`, branches: `<path d="M${s / 2} ${s}V${s / 2}L1 1M${s / 2} ${s / 2}L${s - 1} 2" ${a}/>`, traces: `<path d="M0 3h${s / 2}v${s / 2}h${s / 2}" ${a}/><circle cx="${s / 2}" cy="3" r="1.300" ${f}/>`, shine: `<path d="M0 ${s}L${s} 0" stroke="#FFFFFF" stroke-opacity="${o}" stroke-width="${s / 4}"/>`, glow: `<path d="M0 0h3" ${a}/>` }[p];
  return { id, svg: `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${body}</pattern>` };
}
function shapePath(o) {
  const a = o.at, y = (v) => -v;
  if (o.shape === 'rect') return `M${a[0]} ${y(a[1])}h${a[2]}v${-a[3]}h${-a[2]}z`;
  if (o.shape === 'poly') return 'M' + a.reduce((r, v, i) => r + (i % 2 ? y(v) + (i < a.length - 1 ? 'L' : '') : v + ' '), '') + 'z';
  if (o.shape === 'circle') return `M${a[0] - a[2]} ${y(a[1])}a${a[2]} ${a[2]} 0 1 0 ${2 * a[2]} 0a${a[2]} ${a[2]} 0 1 0 ${-2 * a[2]} 0z`;
  if (o.shape === 'dome') return `M${a[0] - a[2]} ${y(a[1])}a${a[2]} ${a[3]} 0 0 1 ${2 * a[2]} 0z`;
  const r = a[2] / 2; return `M${a[0]} ${y(a[1])}v${-(a[3] - r)}a${r} ${r} 0 0 1 ${a[2]} 0v${a[3] - r}z`;
}
export function landmark(b, pal, level = 4, flopped = false) {
  const s = K.silhouettes[b.silhouette], m = b.materials, tint = (i) => (m[i] && K.materials[m[i]].tint) || null, seed = rnd([...b.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  const v = [0, 0.12, -0.1, 0.06, -0.05][b.slot - 1], swap = b.slot % 2 === 0; let P = swap ? pal.secondary : pal.primary, Q = swap ? pal.primary : pal.secondary; P = v > 0 ? light(P, v) : dark(P, -v);
  let body = tint(0) ? mix(P, tint(0), 0.35) : P, roof = tint(1) ? mix(Q, tint(1), 0.25) : Q, cream = '#F6EAD2';
  if (level === 1) body = roof = cream; if (level === 2) body = cream;
  const lit = level === 4, col = { body, shade: dark(body, 0.14), roof, trim: light(level === 1 ? cream : Q, 0.3), accent: level < 3 ? light(cream, 0.2) : pal.accent, door: mix(pal.ink, body, 0.15), window: lit ? light(pal.accent, 0.55) : dark(pal.skyBottom, 0.25), leaf: mix(P, '#5E9E5B', 0.5), leaf2: light(mix(P, '#5E9E5B', 0.5), 0.14), glass: mix(P, '#DCEBF0', 0.7), water: mix('#7CC6E8', pal.skyTop, 0.3), blade: light(Q, 0.35), eye: pal.ink, wheel: pal.ink };
  if (level === 1) col.leaf = col.leaf2 = col.glass = col.water = cream;
  let defs = '', out = ''; const pat = level >= 3 ? [0, 1].map((i) => (m[i] ? pattern(m[i], pal.ink) : null)) : []; pat.forEach((p) => p && (defs += p.svg));
  const gold = lit ? `stroke="#F6C453" stroke-width="2.200"` : `stroke="${dark(body, 0.28)}" stroke-width="1"${level === 1 ? ' stroke-dasharray="4 3"' : ''}`;
  for (const o of s.ops) { const d = shapePath(o);
    if (o.role === 'ring') { const [x, y, r] = o.at; out += `<circle cx="${x}" cy="${-y}" r="${r}" fill="${light(body, 0.45)}" fill-opacity=".35" stroke="${roof}" stroke-width="7"/>`; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; out += `<path d="M${x} ${-y}l${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}" stroke="${roof}" stroke-width="2.500"/>`; } continue; }
    const big = ['body', 'roof', 'leaf', 'glass'].includes(o.role);
    if (big) out += `<path d="${d}" transform="translate(3 4)" fill="${pal.ink}" fill-opacity=".2"/>`;
    out += `<path d="${d}" fill="${col[o.role]}" ${o.role === 'glass' ? 'fill-opacity=".8"' : ''} ${big ? gold : ''}/>`;
    const p = o.role === 'body' ? pat[0] : o.role === 'roof' ? pat[1] || null : null; if (p) out += `<path d="${d}" fill="url(#${p.id})"/>`;
    if (o.role === 'wheel') out += `<circle cx="${o.at[0]}" cy="${-o.at[1]}" r="${o.at[2] / 2}" fill="${col.trim}"/>`; }
  if (level >= 3) { const e = s.emblem, statue = b.silhouette === 'statue';
    if (!statue) out += `<circle cx="${e.x}" cy="${-e.y}" r="${e.size * 0.78}" fill="${light(pal.skyBottom, 0.45)}" stroke="${dark(roof, 0.2)}" stroke-width="1.500"/>`;
    out += statue ? motif(b.motifs[0], e.x + 2, -e.y + 3, e.size * 1.1, pal.ink, 'fill-opacity=".2"') + motif(b.motifs[0], e.x, -e.y, e.size * 1.1, pal.accent, `stroke="${dark(pal.accent, 0.3)}" stroke-width=".8"`) : motif(b.motifs[0], e.x, -e.y, e.size, mix(pal.accent, pal.ink, 0.12)); }
  if (lit && b.motifs[1]) { const n = 3; for (let i = 0; i < n; i++) out += motif(b.motifs[1], 14 + (i * 72) / (n - 1), -3 - 4 * (i === 1 ? 0 : 1), 11, i === 1 ? pal.accent : light(Q, 0.2), `stroke="${pal.ink}" stroke-opacity=".35" stroke-width=".6"`); }
  if (lit && b.motifs[2]) out += motif(b.motifs[2], seed() < 0.5 ? 22 : 78, -s.height * 0.24, 13, light(pal.accent, 0.25), `stroke="${pal.ink}" stroke-opacity=".4" stroke-width=".7"`);
  if (level === 2) out += [12, 46, 80].map((x) => `<path d="M${x} 0v${-s.height * 0.85}" stroke="#A9713F" stroke-width="3"/>`).join('') + `<path d="M8 ${-s.height * 0.35}h80M8 ${-s.height * 0.65}h80" stroke="#C58B52" stroke-width="3"/>`;
  if (flopped) out += `${motif('mask', 50, -s.height * 0.55, 40, pal.accent)}<path d="M30 -30l26 22M52 -32l-18 26" stroke="#E6D3A8" stroke-width="7" stroke-opacity=".9"/>`;
  const t = flopped ? `skewX(${K.flopped.skewXDeg}) scale(1 ${K.flopped.scaleY})` : level === 1 ? 'scale(1 .55)' : ''; return `<defs>${defs}</defs><g transform="${t}">${out}</g>`;
}
function ridge(kind, y, amp, fill, R, pal) {
  let d = `M0 ${H}L0 ${y}`, x = 0, extra = ''; const add = (s) => (extra += s);
  if (['hills', 'cloudbank', 'bushes', 'hedges', 'trees', 'palms', 'leaves'].includes(kind)) { const w = { hills: 130, cloudbank: 64, bushes: 34, hedges: 46, trees: 40, palms: 60, leaves: 30 }[kind]; while (x < W) { const q = w * (0.7 + R() * 0.7), a = amp * (0.6 + R() * 0.6); if (kind === 'trees') { d += `L${x + q * 0.1} ${y}L${x + q / 2} ${y - a * 1.7}L${x + q * 0.9} ${y}`; } else d += `Q${x + q / 2} ${y - a * 1.5} ${x + q} ${y}`; x += q; } }
  else if (kind === 'peaks') while (x < W) { const q = 90 + R() * 80, a = amp * (1 + R()); d += `L${x + q / 2} ${y - a * 1.4}L${x + q} ${y}`; add(`<path d="M${x + q / 2} ${y - a * 1.4}l${q * 0.11} ${a * 0.32}l${-q * 0.07} ${-a * 0.06}l${-q * 0.05} ${a * 0.1}l${-q * 0.1} ${-a * 0.04}z" fill="#FFFFFF" fill-opacity=".65"/>`); x += q; }
  else if (['dunes', 'waves', 'furrows', 'rug', 'planks', 'craters'].includes(kind)) { const w = kind === 'waves' ? 40 : 170; while (x < W) { const q = w * (0.8 + R() * 0.5), a = amp * (kind === 'waves' ? 0.35 : 0.7); d += `C${x + q * 0.4} ${y - a * 1.6} ${x + q * 0.6} ${y - a} ${x + q} ${y}`; if (kind === 'craters') add(`<ellipse cx="${x + q / 2}" cy="${y + 12}" rx="${14 + R() * 12}" ry="5" fill="${pal.ink}" fill-opacity=".15"/>`); if (kind === 'furrows') for (let i = 0; i < 5; i++) add(`<path d="M${x + i * 40} ${y + 60}Q${x + i * 34 + 20} ${y + 20} ${W / 2} ${y}" stroke="${pal.ink}" stroke-opacity=".12" stroke-width="4" fill="none"/>`); x += q; } }
  else if (['mesas', 'skyline', 'rooftops', 'shelves', 'strata', 'crystals', 'lamps'].includes(kind)) while (x < W) { const q = (kind === 'skyline' ? 34 : kind === 'rooftops' ? 48 : 80) * (0.7 + R() * 0.7), a = amp * (0.5 + R()); if (kind === 'rooftops') d += `L${x} ${y - a * 0.5}L${x + q / 2} ${y - a}L${x + q} ${y - a * 0.5}L${x + q} ${y}`; else if (kind === 'crystals') d += `L${x + q * 0.3} ${y - a * 1.5}L${x + q * 0.5} ${y - a * 0.3}L${x + q * 0.75} ${y - a}L${x + q} ${y}`; else d += `L${x + (kind === 'mesas' ? 10 : 0)} ${y - a}L${x + q - (kind === 'mesas' ? 10 : 2)} ${y - a}L${x + q} ${y}`; if (kind === 'skyline') for (let k = 0; k < 3; k++) if (R() < 0.6) add(`<rect x="${x + 6 + k * 8}" y="${y - a + 8 + R() * 20}" width="4" height="6" fill="${light(pal.accent, 0.4)}" fill-opacity=".6"/>`); x += q; }
  else if (['reeds', 'blades', 'vines', 'coralbed', 'stalactites', 'spirals', 'arches'].includes(kind)) { while (x < W) { const q = 22 + R() * 30, a = amp * (0.8 + R()); if (kind === 'arches') { d += `L${x} ${y - a}a${q} ${q} 0 0 1 ${q * 2} 0L${x + q * 2} ${y}`; x += q * 2; } else if (kind === 'coralbed') { d += `C${x} ${y - a * 1.5} ${x + q} ${y - a * 1.5} ${x + q} ${y}`; x += q; } else if (kind === 'stalactites') { add(`<path d="M${x} 0l${q / 2} ${a * 1.8}l${q / 2} ${-a * 1.8}z" fill="${fill}"/>`); d += `L${x + q / 2} ${y - a * 0.5}L${x + q} ${y}`; x += q; } else { d += `Q${x + q * 0.2} ${y - a} ${x + q * 0.5} ${y - a * 1.5}Q${x + q * 0.5} ${y - a * 0.4} ${x + q} ${y}`; x += q; } } }
  else if (kind === 'wallpaper') { for (let i = 0; i < 9; i++) add(`<rect x="${i * 46}" y="0" width="22" height="${y}" fill="${fill}" fill-opacity=".35"/>`); d += `L${W} ${y}`; }
  else d += `L${W} ${y}`;
  d += `L${W} ${y}L${W} ${H}z`; return `<path d="${d}" transform="translate(0 -5)" fill="${pal.ink}" fill-opacity=".1"/><path d="${d}" fill="${fill}"/>${extra}`;
}
export function page(t, opts = {}) {
  const pal = t.palette, R = rnd(t.index * 101), B = K.biomes[t.biome], g = 'g' + uid++;
  let o = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.skyTop}"/><stop offset=".75" stop-color="${pal.skyBottom}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})"/>`;
  const lum = rgb(pal.skyTop).reduce((a, b) => a + b, 0) / 765;
  if (['stars', 'snow', 'bubbles', 'embers', 'glints', 'bokeh'].includes(B.sky) || lum < 0.3) for (let i = 0; i < 26; i++) { const k = B.sky, x = R() * W, y = R() * 220, r = k === 'bokeh' ? 8 + R() * 16 : k === 'bubbles' ? 2 + R() * 6 : 1 + R() * 2; o += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${k === 'embers' ? pal.accent : '#FFFFFF'}" fill-opacity="${k === 'bokeh' ? 0.14 : 0.6}"/>`; }
  if (B.sky === 'sun' || (B.sky === 'clouds' && t.index % 3 === 0)) o += `<circle cx="${70 + R() * 250}" cy="90" r="34" fill="${light(pal.skyBottom, 0.45)}"/><circle cx="${300 - R() * 10}" cy="60" r="0"/>`;
  if (B.sky === 'clouds' || B.sky === 'mist') for (let i = 0; i < 3; i++) o += motif('cloud', 40 + i * 140 + R() * 40, 50 + R() * 70, 54 + R() * 40, '#FFFFFF', `fill-opacity="${B.sky === 'mist' ? 0.25 : 0.7}"`);
  const c1 = mix(pal.skyBottom, pal.ground, 0.35), c2 = mix(pal.skyBottom, pal.ground, 0.62), c3 = mix(pal.ground, pal.primary, 0.12);
  o += ridge(B.far, 215, 38, c1, R, pal) + ridge(B.mid, 262, 30, c2, R, pal); for (let i = 0; i < 5; i++) o += motif(B.props[i % B.props.length], 24 + i * 86 + R() * 24, 262 + R() * 12, 22 + R() * 10, mix(c2, pal.ink, 0.28));
  o += ridge(B.near, 318, 14, pal.ground, R, pal) + `<path d="M0 420Q${W / 2} 386 ${W} 420V${H}H0z" fill="${c3}"/><path d="M0 515Q${W / 2} 490 ${W} 515V${H}H0z" fill="${dark(pal.ground, 0.1)}"/>`;
  for (let i = 0; i < 6; i++) o += motif(B.props[i % B.props.length], 20 + i * 70 + R() * 20, 505 + R() * 34, 20, mix(pal.ground, pal.ink, 0.22));
  const lv = opts.levels || [4, 4, 4, 4, 4];
  for (const s of K.slots) { const b = t.buildings[s.slot - 1], k = s.scale * K.footprintScale[b.footprint] * (W * 0.34) / 100, x = s.x * W - 50 * k, y = s.y * H; o += `<ellipse cx="${s.x * W}" cy="${y}" rx="${52 * k}" ry="${8 * k}" fill="${pal.ink}" fill-opacity=".22"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})">${landmark(b, pal, lv[s.slot - 1], opts.flop === s.slot)}</g>`; }
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cell = (s, c) => `<figure>${s}<figcaption>${c}</figcaption></figure>`;
  let h = list.map((i) => cell(page(themes[i - 1]), `${i}. ${themes[i - 1].name} (${themes[i - 1].biome}, ${themes[i - 1].era})`)).join('');
  h += cell(page(themes[0], { levels: [1, 2, 3, 4, 4] }), 'Stages: Crease, Cut, Pop, Gild, Gild') + cell(page(themes[0], { flop: 4 }), 'Slot 4 flopped');
  const motifs = Object.keys(K.motifs).map((m) => `<span title="${m}"><svg viewBox="-1 -1 26 26" width="40"><path d="${K.motifs[m]}" fill="#2B2140" fill-rule="evenodd"/></svg><i>${m}</i></span>`).join('');
  const out = path.join(root, arg('--out', 'docs/reference/procedural_sheet.html')); fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Pop Atlas procedural art reference</title><style>body{margin:16px;background:#F6EAD2;color:#2B2140;font:13px system-ui}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}figure{margin:0}svg{display:block;border-radius:10px}figcaption{padding:4px 2px}section{display:flex;flex-wrap:wrap;gap:8px}span{width:62px;text-align:center}span svg{margin:auto}i{font-style:normal;font-size:10px}</style><h1>Procedural art reference</h1><main>${h}</main><h2>Motifs</h2><section>${motifs}</section></html>`);
  console.log('wrote', path.relative(root, out), list.length + 2, 'pages');
}
