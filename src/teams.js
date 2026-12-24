// Original clubs and players.
import { rng } from './util.js';
const F = {
  '4-3-3': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['CM', .34, -.38], ['DM', .24, 0], ['CM', .38, .38], ['LW', .84, -.76], ['ST', 1, 0], ['RW', .84, .76]],
  '4-2-3-1': [['LB', .05, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .05, .78], ['DM', .26, -.24], ['DM', .28, .24], ['LW', .72, -.74], ['AM', .64, 0], ['RW', .72, .74], ['ST', 1, 0]],
  '4-4-2': [['LB', .04, -.78], ['CB', 0, -.27], ['CB', 0, .27], ['RB', .04, .78], ['LM', .5, -.78], ['CM', .34, -.24], ['CM', .36, .24], ['RM', .5, .78], ['ST', .94, -.2], ['ST', 1, .2]],
  '3-5-2': [['CB', .02, -.48], ['CB', 0, 0], ['CB', .02, .48], ['LM', .42, -.88], ['CM', .36, -.32], ['DM', .24, 0], ['CM', .4, .32], ['RM', .42, .88], ['ST', .94, -.2], ['ST', 1, .2]],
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
const FN = 'Mateo Luan Elias Theo Idris Kwame Rafa Joao Nico Adem Jonas Kenji Malik Sander Owen Bruno Cole Davi Emil Finn Gael Hugo Ivo Jamal Karim Leo Milan Noah Otto Paulo Remy Sami Tariq Viktor Yusuf Zane'.split(' ');
const LN = 'Marlowe Okoro Vance Sandoval Ferrante Lindqvist Adeyemo Castell Brandt Moura Halvorsen Diarra Pellegri Tanaka Whitlock Kovar Amsel Barros Quill Nakano Osei Rutter Salgado Trent Ulrich Vieyra Wexler Yildiz Zanetto Aldana Boateng-Rae Crane Drummel Esposti Falk Grieves Holm Ibarra Juric Kade Lozano Merino Norde Okafor-Lee Prado Quist Rourke Selke Tomic Umana Varga Wolfe Ximen Yarrow Zeller Abara Belmonte Corvo Dahl Eklund Fontaine Garrow Hale Isaksen Jarvis Keane-Roy Laurent Mbeki Novak Orsini Penrose Rask Sorel Thorne Ueda Vidal Winslow Aksoy Birch Cisse Delacroix Ewing Farris Gallo Hendry Imani Jovan Koller Lund Moreau Nyland Oduya Pike Roman Stroud Tavares Ulloa Voss Weir Yates Zorba Arden Blythe Caron Dossa Eriksen Flint Gomis Hart Iriarte Jensen Kessel Leclair Mendel Nash Ojeda Palmer Reyes Sable Tully Usman Valente Wilde Yoon Zidar'.split(' ');
const HS = [null, 'short04', 'short04', 'short02', 'short01', 'short02', 'afro01'], HC = ['#14100d', '#0b0908', '#2a1a10', '#4a2f1a', '#7d5630', '#b98d4f', '#1c1512'];
const BO = ['#f2f2f2', '#ff4a1c', '#1be0c4', '#ffe500', '#16161a', '#ff2e88', '#2f7bff', '#b6ff1a'];
const TINT = [[1, 1, 1], [1, .95, .9], [.95, .85, .78], [1.35, 1.28, 1.2], [.95, .95, .95], [1.75, 1.62, 1.5], [1, 1, 1], [.85, .78, .7]], SK = [0, 1, 1, 2, 2, 2, 3, 1];
const B = { // role weights: pace shoot pass dribble defend physical
  GK: [-24, -60, -14, -40, -40, 0], CB: [-8, -30, -8, -16, 5, 5], LB: [4, -20, -2, -2, 0, -2], DM: [-6, -14, 2, -2, 2, 3], CM: [-2, -6, 3, 2, -8, -1], AM: [1, 1, 4, 5, -30, -8], LM: [4, -4, 0, 3, -14, -5], LW: [7, 1, 0, 5, -36, -10], ST: [4, 6, -7, 2, -42, 2],
};
B.RB = B.LB; B.RM = B.LM; B.RW = B.LW;
let li = 0; const seen = LN.slice();
export const TEAMS = D.map((d, ti) => {
  const r = rng(1000 + ti * 77); const [name, abbr, ovr, form, a, b, c, sponsor, pat, aw, shape, mark, poss, press] = d;
  const crest = { c1: a === '#ffffff' || a === '#f7f7f5' ? c : a, c2: b === a ? c : (a === '#f7f7f5' ? '#f7f7f5' : c), c3: '#ffffff', abbr, shape, mark };
  const t = { name, abbr, ovr, form, crest, sponsor, poss, press, stadium: ['Harbour Lights Arena', 'Northgate Park', 'Estadio Solana', 'Arena do Sul', 'Eisenwald Stadion', 'Campo Brisa', 'The Perch', 'Stade Azur', 'Estadio do Vento', 'Ravna Dome'][ti] };
  const dark = (h) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) < 140; };
  if (abbr === 'SOL') { crest.c1 = '#3b1c5a'; crest.c2 = '#c9a227'; } t.home = { a, b, trim: c, shorts: pat === 'stripes' || pat === 'half' ? c === '#ffffff' ? a : c : dark(a) ? (ti % 2 ? a : c) : a, socks: a, num: dark(a) ? (c === '#1c1c1c' ? '#ffffff' : c) : c, pat, team: t, sleeve: pat === 'half' ? b : a };
  t.away = { a: aw[0], b: aw[1], trim: aw[2], shorts: aw[0], socks: aw[0], num: dark(aw[0]) ? (dark(aw[2]) ? '#ffffff' : aw[2]) : aw[2], pat: 'fade', team: t, sleeve: aw[0] };
  t.gk = { a: ['#d7f205', '#ff7a00', '#12c8a0', '#c43cff'][ti % 4], b: '#111', trim: '#111111', shorts: ['#d7f205', '#ff7a00', '#12c8a0', '#c43cff'][ti % 4], socks: '#111111', num: '#111111', pat: 'fade', team: t }; t.gk.b = t.gk.a;
  const roles = ['GK', ...F[form].map(x => x[0]), 'GK', 'CB', 'CM', 'LW', 'ST']; const nums = [1, 3, 4, 5, 2, 8, 6, 10, 11, 9, 7, 13, 15, 16, 17, 19];
  t.players = roles.map((role, i) => {
    const head = r.i(8), star = i > 5 && i < 11 && r() < .35 ? 4 : 0, o = ovr + (i > 10 ? -5 : 0) + star + r.i(5) - 2, w = B[role], at = w.map(x => Math.max(20, Math.min(97, Math.round(o + x + r.i(7) - 3))));
    const [pac, sho, pas, dri, def, phy] = at;
    return { name: LN[(li++ * 1) % LN.length], first: FN[r.i(FN.length)], num: nums[i], role, ovr: o, pac, sho, pas, dri, def, phy, gk: role === 'GK' ? o : 0, acc: Math.min(97, pac + r.i(7) - 3), sta: 70 + r.i(26), foot: r() < .24 ? -1 : 1, skill: Math.max(1, Math.round((dri - 50) / 10)), h: role === 'GK' ? 1.86 + r() * .1 : role === 'CB' ? 1.83 + r() * .1 : 1.72 + r() * .17, look: { tint: TINT[head], skin: SK[head], head, hairStyle: head === 6 ? HS[1 + r.i(5)] : HS[r.i(HS.length - (([3, 4, 5].includes(head)) ? 0 : 1))], hair: [3, 4, 5].includes(head) ? HC[r.i(2)] : HC[r.i(HC.length)], eye: head < 2 && r() < .6 ? 1 : 0, boots: BO[r.i(BO.length)], girth: .97 + r() * .07 } };
  });
  return t;
});
export const REFKIT = { a: '#1a1a1a', b: '#1a1a1a', trim: '#e8ff3a', shorts: '#1a1a1a', socks: '#1a1a1a', num: '#ffffff', pat: 'plain' };
export function clash(h, a) { const c = (s) => { const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, x = c(h.a), y = c(a.a); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 150; }
