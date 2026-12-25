// Clubs, squads, formations and how a player fits a position.
import { rng } from './util.js'; import { CLUBS, SQUADS } from './clubs.js'; import { unpack } from './roster.js'; import { TINT, SK, realLook } from './looks.js';
const F = {
  '4-3-3': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['CM', .34, -.38], ['DM', .24, 0], ['CM', .38, .38], ['LW', .84, -.76], ['ST', 1, 0], ['RW', .84, .76]],
  '4-2-3-1': [['LB', .05, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .05, .78], ['DM', .26, -.24], ['DM', .28, .24], ['LW', .84, -.72], ['AM', .76, 0], ['RW', .84, .72], ['ST', 1, 0]],
  '4-4-2': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['LM', .5, -.78], ['CM', .34, -.24], ['CM', .36, .24], ['RM', .5, .78], ['ST', .94, -.2], ['ST', 1, .2]],
  '3-5-2': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .42, -.88], ['CM', .36, -.32], ['DM', .24, 0], ['CM', .4, .32], ['RM', .42, .88], ['ST', .94, -.2], ['ST', 1, .2]],
  '4-1-2-1-2': [['LB', .06, -.8], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .06, .8], ['DM', .2, 0], ['LM', .42, -.5], ['RM', .42, .5], ['AM', .68, 0], ['ST', .96, -.24], ['ST', 1, .24]],
  '4-1-4-1': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['DM', .2, 0], ['LM', .6, -.8], ['CM', .45, -.28], ['CM', .45, .28], ['RM', .6, .8], ['ST', 1, 0]],
  '4-5-1': [['LB', .03, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .03, .78], ['LM', .48, -.82], ['CM', .32, -.36], ['DM', .24, 0], ['CM', .32, .36], ['RM', .48, .82], ['ST', 1, 0]],
  '3-4-3': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .4, -.86], ['CM', .32, -.26], ['CM', .32, .26], ['RM', .4, .86], ['LW', .86, -.62], ['ST', 1, 0], ['RW', .86, .62]],
  '5-3-2': [['LB', .1, -.88], ['CB', .01, -.44], ['CB', 0, 0], ['CB', .01, .44], ['RB', .1, .88], ['CM', .36, -.4], ['DM', .26, 0], ['CM', .36, .4], ['ST', .94, -.2], ['ST', 1, .2]],
  '5-4-1': [['LB', .06, -.88], ['CB', .01, -.44], ['CB', 0, 0], ['CB', .01, .44], ['RB', .06, .88], ['LM', .5, -.72], ['CM', .32, -.24], ['CM', .32, .24], ['RM', .5, .72], ['ST', 1, 0]],
};
// more shapes, under the names people know them by
const ALB = [['LB', .05, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .05, .78]];
Object.assign(F, {
  '4-2-3-1 narrow': [...ALB, ['DM', .26, -.22], ['DM', .28, .22], ['AM', .78, -.42], ['AM', .74, 0], ['AM', .78, .42], ['ST', 1, 0]],
  '4-3-3 holding': [...ALB, ['DM', .24, -.24], ['CM', .42, 0], ['DM', .24, .24], ['LW', .84, -.76], ['ST', 1, 0], ['RW', .84, .76]],
  '4-3-3 attack': [...ALB, ['CM', .32, -.28], ['AM', .62, 0], ['CM', .32, .28], ['LW', .84, -.76], ['ST', 1, 0], ['RW', .84, .76]],
  '4-3-3 false 9': [...ALB, ['CM', .34, -.36], ['DM', .24, 0], ['CM', .36, .36], ['LW', .9, -.66], ['AM', .72, 0], ['RW', .9, .66]],
  '4-4-2 holding': [...ALB, ['LM', .5, -.78], ['DM', .25, -.22], ['DM', .27, .22], ['RM', .5, .78], ['ST', .94, -.2], ['ST', 1, .2]],
  '4-2-2-2': [...ALB, ['DM', .26, -.22], ['DM', .28, .22], ['AM', .72, -.55], ['AM', .72, .55], ['ST', .96, -.2], ['ST', 1, .2]],
  '4-3-2-1': [...ALB, ['CM', .34, -.4], ['CM', .3, 0], ['CM', .36, .4], ['LW', .82, -.38], ['ST', 1, 0], ['RW', .82, .38]],
  '3-4-2-1': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .42, -.88], ['CM', .32, -.24], ['CM', .32, .24], ['RM', .42, .88], ['AM', .82, -.36], ['ST', 1, 0], ['AM', .82, .36]],
  '5-2-3': [['LB', .1, -.88], ['CB', .01, -.44], ['CB', 0, 0], ['CB', .01, .44], ['RB', .1, .88], ['CM', .34, -.24], ['CM', .34, .24], ['LW', .8, -.62], ['ST', 1, 0], ['RW', .8, .62]],
});
export const FORMATIONS = F;
const FN = 'Mateo Luan Elias Theo Idris Kwame Rafa Joao Nico Adem Jonas Kenji Malik Sander Owen Bruno Cole Davi Emil Finn Gael Hugo Ivo Jamal Karim Leo Milan Noah Otto Paulo Remy Sami Tariq Viktor Yusuf Zane'.split(' ');
const LN = 'Marlowe Okoro Vance Sandoval Ferrante Lindqvist Adeyemo Castell Brandt Moura Halvorsen Diarra Pellegri Tanaka Whitlock Kovar Amsel Barros Quill Nakano Osei Rutter Salgado Trent Ulrich Vieyra Wexler Yildiz Zanetto Aldana Boateng-Rae Crane Drummel Esposti Falk Grieves Holm Ibarra Juric Kade Lozano Merino Norde Okafor-Lee Prado Quist Rourke Selke Tomic Umana Varga Wolfe Ximen Yarrow Zeller Abara Belmonte Corvo Dahl Eklund Fontaine Garrow Hale Isaksen Jarvis Keane-Roy Laurent Mbeki Novak Orsini Penrose Rask Sorel Thorne Ueda Vidal Winslow Aksoy Birch Cisse Delacroix Ewing Farris Gallo Hendry Imani Jovan Koller Lund Moreau Nyland Oduya Pike Roman Stroud Tavares Ulloa Voss Weir Yates Zorba Arden Blythe Caron Dossa Eriksen Flint Gomis Hart Iriarte Jensen Kessel Leclair Mendel Nash Ojeda Palmer Reyes Sable Tully Usman Valente Wilde Yoon Zidar'.split(' ');
const HS = [null, 'short04', 'short04', 'short02', 'short01', 'short02', 'afro01'], HC = ['#14100d', '#0b0908', '#2a1a10', '#4a2f1a', '#7d5630', '#b98d4f', '#1c1512'];
const BO = ['#f2f2f2', '#ff4a1c', '#1be0c4', '#ffe500', '#16161a', '#ff2e88', '#2f7bff', '#b6ff1a'];
const B = { // role weights: pace shoot pass dribble defend physical
  GK: [-24, -60, -14, -40, -40, 0], CB: [-8, -30, -8, -16, 5, 5], LB: [4, -20, -2, -2, 0, -2], DM: [-6, -14, 2, -2, 2, 3], CM: [-2, -6, 3, 2, -8, -1], AM: [1, 1, 4, 5, -30, -8], LM: [4, -4, 0, 3, -14, -5], LW: [7, 1, 0, 5, -36, -10], ST: [4, 6, -7, 2, -42, 2],
};
B.RB = B.LB; B.RM = B.LM; B.RW = B.LW;
export const ROLES = ['GK', 'LB', 'CB', 'RB', 'DM', 'LM', 'CM', 'RM', 'AM', 'LW', 'ST', 'RW'];
// How well a man of one position plays another: 1 is home, everything else costs him a little.
const NEAR = { LB: { LM: .93, RB: .92, CB: .9 }, RB: { RM: .93, LB: .92, CB: .9 }, CB: { DM: .92, LB: .9, RB: .9 }, DM: { CM: .96, CB: .92 }, CM: { DM: .96, AM: .95, LM: .92, RM: .92 }, AM: { CM: .95, LW: .94, RW: .94, ST: .92, LM: .93, RM: .93 }, LM: { LW: .98, RM: .95, LB: .92, AM: .93, CM: .92, RW: .93 }, RM: { RW: .98, LM: .95, RB: .92, AM: .93, CM: .92, LW: .93 }, LW: { LM: .98, RW: .96, ST: .94, AM: .94, RM: .93 }, RW: { RM: .98, LW: .96, ST: .94, AM: .94, LM: .93 }, ST: { LW: .93, RW: .93, AM: .92 } };
export const fit = (d, role) => d.role === role || d.alt?.includes(role) ? 1 : d.role === 'GK' || role === 'GK' ? .35 : Math.max(NEAR[d.role]?.[role] || .82, ...(d.alt || []).map(a => (NEAR[a]?.[role] || .8) * .99));
const dark = (h) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) < 140; };
const hex = (v, f) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : f;
export const clean = (s, n = 24) => String(s ?? '').normalize('NFC').replace(/[<>&"'`\\\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
// Best eleven for a formation. Scarce positions are filled first so nobody useful is left out of place.
export function lineup(players, form) {
  const slots = ['GK', ...F[form].map(x => x[0])], pool = players.slice(), out = Array(11).fill(null), val = (d, r) => d.ovr * Math.pow(fit(d, r), 2.2) * (d.fitn === undefined ? 1 : .8 + .2 * d.fitn) * (d.inj ? .3 : 1);
  const order = slots.map((r, i) => ({ r, i, n: pool.filter(d => fit(d, r) === 1).length })).sort((a, b) => (b.r === 'GK') - (a.r === 'GK') || a.n - b.n);
  for (const { r, i } of order) { let b = -1, bv = -1; pool.forEach((d, k) => { const v = val(d, r); if (v > bv) { bv = v; b = k; } }); if (b >= 0) out[i] = pool.splice(b, 1)[0]; }
  // trade places while it makes the side better
  for (let pass = 0, better = true; better && pass < 6; pass++) { better = false; for (let i = 1; i < 11; i++) for (let j = i + 1; j < 11; j++) { const a = out[i], b = out[j]; if (a && b && val(a, slots[j]) + val(b, slots[i]) > val(a, slots[i]) + val(b, slots[j]) + .01) { out[i] = b; out[j] = a; better = true; } } }
  pool.sort((a, b) => b.ovr - a.ovr); const gk = pool.findIndex(d => d.role === 'GK'); if (gk > 0) pool.unshift(pool.splice(gk, 1)[0]);
  return [...out.filter(Boolean), ...pool];
}
export const sideRating = (t) => { const a = t.players.slice(0, 11), slots = ['GK', ...F[t.form].map(x => x[0])], av = (f) => { const l = a.map((p, i) => [slots[i], p.ovr * fit(p, slots[i])]).filter(x => f(x[0])); return Math.round(l.reduce((s, x) => s + x[1], 0) / (l.length || 1)); }; return { ovr: av(() => 1), att: av(r => ['ST', 'LW', 'RW', 'AM'].includes(r)), mid: av(r => ['CM', 'DM', 'AM', 'LM', 'RM'].includes(r)), def: av(r => ['CB', 'LB', 'RB', 'GK'].includes(r)) }; };
// Turns plain club data (which is what gets stored) into everything a match needs.
export function dress(t) {
  if (!F[t.form]) t.form = '4-3-3'; const k = t.kit || (t.kit = {}); k.a = hex(k.a, '#d3492b'); k.b = hex(k.b, '#ffffff'); k.c = hex(k.c, '#ffffff'); k.pat = k.pat || 'plain'; k.aw = [hex(k.aw?.[0], '#f2f2f2'), hex(k.aw?.[1], '#dddddd'), hex(k.aw?.[2], '#1b2540')];
  const { a, b, c, pat, aw } = k, pale = !dark(a) && parseInt(a.slice(1, 3), 16) > 225 && parseInt(a.slice(5, 7), 16) > 205, sh = hex(k.shorts, pat === 'stripes' || pat === 'half' ? (c === '#ffffff' ? a : c) : dark(a) ? (t.name.length % 2 ? a : c) : a);
  t.crest = { c1: hex(t.badge?.c1, pale ? c : a), c2: hex(t.badge?.c2, b === a ? c : pale ? '#f7f7f5' : c === '#ffffff' && b !== '#ffffff' ? b : c), c3: '#ffffff', abbr: t.abbr, shape: t.badge?.shape ?? 0, mark: t.badge?.mark ?? 0 };
  t.home = { a, b, trim: c, shorts: sh, socks: hex(k.socks, a), num: dark(a) === dark(c) ? (dark(a) ? '#ffffff' : '#14161c') : c, pat, team: t, sleeve: pat === 'half' || pat === 'sleeves' ? b : a };
  t.away = { a: aw[0], b: aw[1], trim: aw[2], shorts: aw[0], socks: aw[0], num: dark(aw[0]) === dark(aw[2]) ? (dark(aw[0]) ? '#ffffff' : '#14161c') : aw[2], pat: 'fade', team: t, sleeve: aw[0] };
  let g = 0; for (const ch of t.abbr) g += ch.charCodeAt(0); const gs = ['#d7f205', '#ff7a00', '#12c8a0', '#c43cff'].filter(x => !near(x, a)), gc = gs[g % gs.length] || '#d7f205'; t.gk = { a: gc, b: gc, trim: '#111111', shorts: gc, socks: '#111111', num: '#111111', pat: 'fade', team: t };
  t.sponsor = t.sponsor || 'TOUCHLINE'; t.stadium = t.stadium || t.name + ' Ground'; t.poss = t.poss ?? .55; t.press = t.press ?? .65; t.ovr = sideRating(t).ovr; return t;
}
const rgb = (s) => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, near = (p, q) => { const x = rgb(p), y = rgb(q); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 150; };
export const plain = (t) => { const { id, name, abbr, form, kit, badge, sponsor, stadium, poss, press, lg, players, custom, src } = t; return { id, name, abbr, form, kit, badge, sponsor, stadium, poss, press, lg, players, custom, src }; };
export function lookFor(r) { const head = r.i(8); return { tint: TINT[head], skin: SK[head], head, hairStyle: head === 6 ? HS[1 + r.i(5)] : HS[r.i(HS.length - (([3, 4, 5].includes(head)) ? 0 : 1))], hair: [3, 4, 5].includes(head) ? HC[r.i(2)] : HC[r.i(HC.length)], eye: head < 2 && r() < .6 ? 1 : 0, boots: BO[r.i(BO.length)], girth: .97 + r() * .07 }; }
let li = 0;
export function makePlayer(r, role, o, num, id) {
  const w = B[role], [pac, sho, pas, dri, def, phy] = w.map(x => Math.max(20, Math.min(97, Math.round(o + x + r.i(7) - 3)))), age = 17 + r.i(18);
  return { id, name: LN[(li++) % LN.length], first: FN[r.i(FN.length)], num, role, ovr: o, pac, sho, pas, dri, def, phy, gk: role === 'GK' ? o : 0, acc: Math.min(97, pac + r.i(7) - 3), sta: 70 + r.i(26), foot: r() < .24 ? -1 : 1, wf: 2 + r.i(3), skill: Math.max(1, Math.min(5, Math.round((dri - 48) / 9))), age, pot: Math.min(95, o + (age < 24 ? r.i(26 - age) + 2 : 0)), h: role === 'GK' ? 1.86 + r() * .1 : role === 'CB' ? 1.83 + r() * .1 : 1.72 + r() * .17, look: lookFor(r) };
}
export const NUMS = [1, 3, 4, 5, 2, 8, 6, 10, 11, 9, 7, 13, 15, 16, 17, 19, 21, 23, 24, 27];
const h32 = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const BRAND = ['NOVALINE', 'ORBIT', 'AUREA', 'MARVIVA', 'KRAFTIG', 'VENTO', 'TALON', 'LUMIERE', 'ATLANTE', 'TIDEWAY', 'SOLERA', 'NORDLYS'], shade = (c) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * .9).toString(16).padStart(2, '0')).join('');
export const TEAMS = CLUBS.map((line, i) => {
  const [lg, form, name, abbr, stadium, a, b, c, pat, shorts, socks, aw, at, poss, press] = line.split('|'), h = h32(name);
  const players = SQUADS[abbr].split('\n').map(s => { const d = unpack(s); const r = rng(h32(d.id)); d.look = realLook(d, abbr, lookFor(r), r); d.pot = Math.min(95, d.ovr + (d.age < 24 ? 2 + h32(d.id) % (26 - Math.max(16, d.age)) : 0)); return d; });
  return dress({ id: abbr, name, abbr, form, kit: { a, b, c, pat, shorts, socks, aw: [aw, shade(aw), at] }, badge: { shape: h % 3, mark: (h >>> 4) % 4 }, sponsor: BRAND[i * 5 % 12], stadium, poss: +poss, press: +press, lg, players });
});
export const REFKIT = { a: '#1a1a1a', b: '#1a1a1a', trim: '#e8ff3a', shorts: '#1a1a1a', socks: '#1a1a1a', num: '#ffffff', pat: 'plain' };
export const clash = (h, a) => near(h.a, a.a);
