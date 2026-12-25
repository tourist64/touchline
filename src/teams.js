// Original clubs and players.
import { rng } from './util.js';
const F = {
  '4-3-3': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['CM', .34, -.38], ['DM', .24, 0], ['CM', .38, .38], ['LW', .84, -.76], ['ST', 1, 0], ['RW', .84, .76]],
  '4-2-3-1': [['LB', .05, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .05, .78], ['DM', .26, -.24], ['DM', .28, .24], ['LW', .72, -.74], ['AM', .64, 0], ['RW', .72, .74], ['ST', 1, 0]],
  '4-4-2': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['LM', .5, -.78], ['CM', .34, -.24], ['CM', .36, .24], ['RM', .5, .78], ['ST', .94, -.2], ['ST', 1, .2]],
  '3-5-2': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .42, -.88], ['CM', .36, -.32], ['DM', .24, 0], ['CM', .4, .32], ['RM', .42, .88], ['ST', .94, -.2], ['ST', 1, .2]],
  '4-1-2-1-2': [['LB', .06, -.8], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .06, .8], ['DM', .2, 0], ['LM', .42, -.5], ['RM', .42, .5], ['AM', .68, 0], ['ST', .96, -.24], ['ST', 1, .24]],
  '4-1-4-1': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['DM', .2, 0], ['LM', .6, -.8], ['CM', .45, -.28], ['CM', .45, .28], ['RM', .6, .8], ['ST', 1, 0]],
  '4-5-1': [['LB', .03, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .03, .78], ['LM', .48, -.82], ['CM', .32, -.36], ['DM', .24, 0], ['CM', .32, .36], ['RM', .48, .82], ['ST', 1, 0]],
  '3-4-3': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .4, -.86], ['CM', .32, -.26], ['CM', .32, .26], ['RM', .4, .86], ['LW', .86, -.62], ['ST', 1, 0], ['RW', .86, .62]],
  '5-3-2': [['LB', .1, -.88], ['CB', .01, -.44], ['CB', 0, 0], ['CB', .01, .44], ['RB', .1, .88], ['CM', .36, -.4], ['DM', .26, 0], ['CM', .36, .4], ['ST', .94, -.2], ['ST', 1, .2]],
  '5-4-1': [['LB', .06, -.88], ['CB', .01, -.44], ['CB', 0, 0], ['CB', .01, .44], ['RB', .06, .88], ['LM', .5, -.72], ['CM', .32, -.24], ['CM', .32, .24], ['RM', .5, .72], ['ST', 1, 0]],
};
export const FORMATIONS = F;
const D = [
  ['Harbour City', 'HBR', 86, '4-3-3', '#c8102e', '#7d0a1d', '#ffffff', 'NOVALINE', 'plain', ['#f4f4f4', '#dfe3ea', '#c8102e'], 0, 3, .75, .7],
  ['Northgate United', 'NGU', 84, '4-2-3-1', '#6cb4ee', '#ffffff', '#0d2340', 'ORBIT', 'stripes', ['#12203a', '#0b1526', '#6cb4ee'], 1, 0, .8, .55],
  ['Real Solana', 'SOL', 87, '4-3-3', '#f7f7f5', '#e9e6dc', '#c9a227', 'AUREA', 'plain', ['#3b1c5a', '#2a1342', '#c9a227'], 1, 1, .6, .6],
  ['Estrela do Sul', 'EDS', 83, '4-2-3-1', '#0f7a43', '#0a5a31', '#ffe14d', 'MARVIVA', 'sash', ['#ffe14d', '#f1cf22', '#0f7a43'], 2, 3, .55, .7],
  ['Union Eisenwald', 'UEW', 84, '4-4-2', '#16181d', '#e5b800', '#e5b800', 'KRAFTIG', 'hoops', ['#e5b800', '#cfa600', '#16181d'], 0, 1, .4, .9],
  ['Atletico Brisa', 'ATB', 82, '4-4-2', '#1746a2', '#d61f3a', '#ffffff', 'VENTO', 'stripes', ['#f2f2f2', '#dcdcdc', '#1746a2'], 0, 2, .35, .8],
  ['Kestrel Rovers', 'KES', 80, '4-4-2', '#f26b1d', '#1c1c1c', '#1c1c1c', 'TALON', 'half', ['#1d2b2a', '#142120', '#f26b1d'], 2, 1, .35, .65],
  ['Olympique Azur', 'OAZ', 85, '4-3-3', '#132a63', '#1b3d94', '#ff4d6d', 'LUMIERE', 'chev', ['#ffd9e0', '#ffc4cf', '#132a63'], 1, 2, .65, .75],
  ['Porto Vento', 'PVT', 81, '3-5-2', '#ffffff', '#0b4aa8', '#0b4aa8', 'ATLANTE', 'band', ['#0b4aa8', '#083a85', '#ffffff'], 2, 2, .6, .5],
  ['Dynamo Ravna', 'DYR', 79, '3-5-2', '#7a1230', '#5c0d24', '#f1e3c4', 'STAHLER', 'pin', ['#f1e3c4', '#e2d2ac', '#7a1230'], 0, 0, .3, .85],
];
const D2 = [ // name, abbr, overall, shape, kit a b trim, sponsor, pattern, away kit, crest shape, crest mark, possession, pressing, ground
  ['Paris Lumiere', 'PLU', 87, '4-3-3', '#1c2452', '#d9364f', '#f3ead7', 'BELVOIR', 'pin', ['#f3ead7', '#e6d9bd', '#1c2452'], 1, 0, .78, .85, 'Parc de la Lanterne'],
  ['Madrid Corona', 'MCO', 87, '4-3-3', '#f4f1ea', '#ddd6c8', '#5a2d82', 'SOLERA', 'plain', ['#5a2d82', '#43206a', '#f4f1ea'], 0, 3, .62, .65, 'Estadio Corona'],
  ['Catalonia FC', 'CAT', 86, '4-3-3', '#e2a21b', '#7a1fa0', '#7a1fa0', 'MIRADOR', 'half', ['#1d1d28', '#111118', '#e2a21b'], 2, 1, .85, .85, 'Camp de la Costa'],
  ['Merseyport', 'MSP', 85, '4-2-3-1', '#0c6b58', '#084b3e', '#ffd35a', 'TIDEWAY', 'fade', ['#f6f2e4', '#e7e0c8', '#0c6b58'], 0, 2, .65, .95, 'Pier Road'],
  ['Milano Navigli', 'MNV', 84, '3-5-2', '#101418', '#1fa3a3', '#ffffff', 'CANALE', 'stripes', ['#ffffff', '#e8ecec', '#1fa3a3'], 1, 1, .55, .6, 'Stadio dei Navigli'],
  ['Bavaria Sud', 'BAS', 86, '4-2-3-1', '#5b0f24', '#8c1c3b', '#ffffff', 'ALPENROT', 'chev', ['#e6eef5', '#cfdbe6', '#5b0f24'], 2, 3, .72, .9, 'Sudkurve Arena'],
]; for (const [i, d] of D.entries()) d.push(['Harbour Lights Arena', 'Northgate Park', 'Estadio Solana', 'Arena do Sul', 'Eisenwald Stadion', 'Campo Brisa', 'The Perch', 'Stade Azur', 'Estadio do Vento', 'Ravna Dome'][i]);
const D3 = [
  ['Lisboa Mareante', 'LMA', 78, '4-3-3', '#b01e2e', '#f2e9d8', '#f2e9d8', 'CAIS', 'hoops', ['#22303c', '#17222b', '#f2e9d8'], 0, 2, .65, .6, 'Estadio da Mare'],
  ['Amstel Boys', 'AMB', 78, '4-3-3', '#f3f3f3', '#dd7a12', '#dd7a12', 'GRACHT', 'band', ['#2b2b55', '#1e1e40', '#dd7a12'], 1, 2, .8, .75, 'Kanaal Arena'],
  ['Clydeforge', 'CLF', 75, '4-4-2', '#2f6d3a', '#f5f5f5', '#f5f5f5', 'IRONBANK', 'half', ['#f5c542', '#e0af2c', '#2f6d3a'], 2, 0, .5, .75, 'Forge Park'],
  ['Bosphorus SK', 'BSK', 77, '4-2-3-1', '#7d1128', '#e7a11a', '#e7a11a', 'KOPRU', 'stripes', ['#ffffff', '#ebebeb', '#7d1128'], 0, 1, .5, .7, 'Bogaz Stadi'],
  ['Kobenhavn Nord', 'KBN', 74, '4-3-3', '#dfe9f3', '#a9c4de', '#1b3a5c', 'NORDLYS', 'fade', ['#1b3a5c', '#122a44', '#dfe9f3'], 1, 3, .6, .65, 'Nordhavn Park'],
  ['Praha Vltava', 'PVL', 74, '4-1-4-1', '#8f1d1d', '#5e1010', '#e9d9a8', 'MOST', 'plain', ['#e9d9a8', '#d8c58b', '#8f1d1d'], 2, 1, .45, .7, 'Stadion u Mostu'],
  ['Buenos Rio', 'BRI', 79, '4-1-2-1-2', '#ffffff', '#3f8f4f', '#3f8f4f', 'PAMPA', 'sash', ['#3f8f4f', '#2f7040', '#ffffff'], 0, 3, .55, .8, 'Estadio del Rio'],
  ['Rio Carioca', 'RCA', 79, '4-2-3-1', '#141414', '#e84545', '#ffffff', 'GUANABARA', 'hoops', ['#ffffff', '#ececec', '#e84545'], 1, 0, .6, .65, 'Arena da Baia'],
  ['Casablanca Atlas', 'CAA', 73, '4-4-2', '#a3161d', '#0e5f3a', '#ffffff', 'MEDINA', 'half', ['#ffffff', '#ebe7dd', '#0e5f3a'], 2, 3, .45, .6, 'Stade de l\'Atlas'],
  ['Cape Union', 'CPU', 71, '4-3-3', '#123c69', '#f0a500', '#f0a500', 'FYNBOS', 'chev', ['#f0a500', '#d99400', '#123c69'], 0, 2, .5, .6, 'Signal Hill Ground'],
  ['Tokyo Raijin', 'TRJ', 75, '3-4-3', '#27134d', '#6e3bd1', '#f7e05e', 'DENKO', 'pin', ['#f7f7fb', '#e2e2ee', '#27134d'], 1, 1, .7, .9, 'Raijin Dome'],
  ['Seoul Hanok', 'SHK', 74, '4-2-3-1', '#d7263d', '#a31a2c', '#101010', 'HANGANG', 'fade', ['#101010', '#050505', '#d7263d'], 2, 2, .65, .85, 'Hanok Stadium'],
  ['Brooklyn Ferry', 'BKF', 74, '4-3-3', '#0a0a0a', '#2a2a2a', '#7ef0c1', 'STOOP', 'plain', ['#7ef0c1', '#62d8a8', '#0a0a0a'], 1, 0, .55, .65, 'Ferry Yard'],
  ['Pacific Sol', 'PSO', 73, '4-3-3', '#ff8e3c', '#e4572e', '#15304b', 'TIDEPOOL', 'fade', ['#15304b', '#0e2237', '#ff8e3c'], 2, 1, .55, .55, 'Sunset Field'],
  ['Sydney Southern', 'SYS', 72, '4-4-2', '#1f8a8a', '#ffffff', '#ffffff', 'BARRAMUNDI', 'band', ['#f4efe6', '#e6dfd0', '#1f8a8a'], 0, 0, .45, .65, 'Harbour Oval'],
  ['Thames Orient', 'THO', 76, '3-5-2', '#3c4f76', '#d1be9c', '#d1be9c', 'LOCKSMITH', 'stripes', ['#d1be9c', '#c0ab86', '#3c4f76'], 1, 3, .5, .7, 'Lock Lane'],
];
const FN = 'Mateo Luan Elias Theo Idris Kwame Rafa Joao Nico Adem Jonas Kenji Malik Sander Owen Bruno Cole Davi Emil Finn Gael Hugo Ivo Jamal Karim Leo Milan Noah Otto Paulo Remy Sami Tariq Viktor Yusuf Zane'.split(' ');
const LN = 'Marlowe Okoro Vance Sandoval Ferrante Lindqvist Adeyemo Castell Brandt Moura Halvorsen Diarra Pellegri Tanaka Whitlock Kovar Amsel Barros Quill Nakano Osei Rutter Salgado Trent Ulrich Vieyra Wexler Yildiz Zanetto Aldana Boateng-Rae Crane Drummel Esposti Falk Grieves Holm Ibarra Juric Kade Lozano Merino Norde Okafor-Lee Prado Quist Rourke Selke Tomic Umana Varga Wolfe Ximen Yarrow Zeller Abara Belmonte Corvo Dahl Eklund Fontaine Garrow Hale Isaksen Jarvis Keane-Roy Laurent Mbeki Novak Orsini Penrose Rask Sorel Thorne Ueda Vidal Winslow Aksoy Birch Cisse Delacroix Ewing Farris Gallo Hendry Imani Jovan Koller Lund Moreau Nyland Oduya Pike Roman Stroud Tavares Ulloa Voss Weir Yates Zorba Arden Blythe Caron Dossa Eriksen Flint Gomis Hart Iriarte Jensen Kessel Leclair Mendel Nash Ojeda Palmer Reyes Sable Tully Usman Valente Wilde Yoon Zidar'.split(' ');
const HS = [null, 'short04', 'short04', 'short02', 'short01', 'short02', 'afro01'], HC = ['#14100d', '#0b0908', '#2a1a10', '#4a2f1a', '#7d5630', '#b98d4f', '#1c1512'];
const BO = ['#f2f2f2', '#ff4a1c', '#1be0c4', '#ffe500', '#16161a', '#ff2e88', '#2f7bff', '#b6ff1a'];
const TINT = [[1, 1, 1], [1, .95, .9], [.95, .85, .78], [1.35, 1.28, 1.2], [.95, .95, .95], [1.75, 1.62, 1.5], [1, 1, 1], [.85, .78, .7]], SK = [0, 1, 1, 2, 2, 2, 3, 1];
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
  t.home = { a, b, trim: c, shorts: sh, socks: hex(k.socks, a), num: dark(a) === dark(c) ? (dark(a) ? '#ffffff' : '#14161c') : c, pat, team: t, sleeve: pat === 'half' ? b : a };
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
const LEAGUES = [['Touchline Premier', [...D, ...D2]], ['Touchline Championship', D3]];
export const TEAMS = LEAGUES.flatMap(([lg, L], li2) => L.map((d, ti) => {
  const r = rng(1000 + (li2 * 40 + ti) * 77), [name, abbr, ovr, form, a, b, c, sponsor, pat, aw, shape, mark, poss, press, stadium] = d, roles = ['GK', ...F[form].map(x => x[0]), 'GK', 'CB', 'CM', 'LW', 'ST', 'RB', 'DM', 'RW', 'AM'];
  const players = roles.map((role, i) => makePlayer(r, role, ovr + (i > 10 ? -5 : 0) + (i > 5 && i < 11 && r() < .35 ? 4 : 0) + r.i(5) - 2, NUMS[i], abbr + i));
  return dress({ id: abbr, name, abbr, form, kit: { a, b, c, pat, aw }, badge: { shape, mark }, sponsor, stadium, poss, press, lg, players });
}));
export const REFKIT = { a: '#1a1a1a', b: '#1a1a1a', trim: '#e8ff3a', shorts: '#1a1a1a', socks: '#1a1a1a', num: '#ffffff', pat: 'plain' };
export const clash = (h, a) => near(h.a, a.a);
