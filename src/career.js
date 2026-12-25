// Career mode without any graphics: calendar, results, tables, cup, transfers, growth and the board.
import { clamp, rng } from './util.js';
import { FORMATIONS, dress, lineup, makePlayer, plain, sideRating } from './teams.js';

const copy = (o) => JSON.parse(JSON.stringify(o)), LEAGUE = 16, CUPDAYS = [4, 10, 17, 24, 30];
export const CUPN = ['Round of 32', 'Round of 16', 'Quarter final', 'Semi final', 'Final'], DIVN = ['Premier', 'Championship'];
const roll = (C) => { const r = rng(C.seed = (C.seed * 1103515245 + 12345) >>> 0); return r; };
const poisson = (r, l) => { let k = 0, p = Math.exp(-l), s = p, u = r(); while (u > s && k < 9) { k++; p *= l / k; s += p; } return k; };

export function newCareer(clubs, me, { seed = Date.now() >>> 0, name = 'Touchline' } = {}) {
  let L = clubs.slice().sort((a, b) => b.ovr - a.ovr); if (L.length < 32) throw new Error('A career needs 32 clubs'); const mine = L.find(c => c.id === me); if (!mine) throw new Error('Unknown club');
  const at = L.indexOf(mine); L = at < 32 ? L.slice(0, 32) : [...L.slice(0, 31), mine];
  const C = { v: 1, name, seed, me, season: 1, day: 0, clubs: {}, divs: [L.slice(0, 16).map(c => c.id), L.slice(16).map(c => c.id)], stats: {}, news: [], offers: [], history: [], conf: 60, budget: 0, uid: 1 };
  for (const c of L) { const p = copy(plain(c)); p.players.forEach(d => { d.fitn = 1; d.inj = 0; d.form = 0; }); C.clubs[c.id] = p; }
  C.budget = Math.round(clamp(Math.exp((mine.ovr - 62) / 7) * 2.2, 2, 120)); startSeason(C); say(C, `Welcome to ${mine.name}. The board has set aside ${money(C.budget)} for players.`); return C;
}
export const money = (m) => m >= 10 ? `${Math.round(m)}M` : m >= 1 ? `${m.toFixed(1)}M` : `${Math.round(m * 1000)}K`;
export const say = (C, t) => { C.news.unshift({ t, s: C.season, d: C.day }); C.news.length = Math.min(C.news.length, 40); };
export const divOf = (C, id) => C.divs[0].includes(id) ? 0 : 1;
const row = () => ({ p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });

function startSeason(C) {
  const r = roll(C); C.day = 0; C.stats = {}; C.tab = C.divs.map(D => Object.fromEntries(D.map(id => [id, row()]))); C.fix = C.divs.map(D => rounds(D, r)); C.cal = []; for (let i = 0; i < 30; i++) { C.cal.push({ t: 'L', r: i }); const k = CUPDAYS.indexOf(i + 1); if (k >= 0) C.cal.push({ t: 'C', r: k }); }
  const all = [...C.divs[0], ...C.divs[1]].map(id => [r(), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]); C.cup = [pair(all)];
  const D = divOf(C, C.me), rank = C.divs[D].slice().sort((a, b) => power(C, b) - power(C, a)).indexOf(C.me) + 1; C.target = D ? Math.max(3, Math.min(12, rank + 1)) : Math.min(13, rank + 2); C.done = false; C.offers = [];
}
const pair = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push({ h: a[i], a: a[i + 1] }); return o; };
// Circle method: everybody meets twice, home and away, never two games in a round.
export function rounds(ids, r) { const a = ids.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), n = a.length, R = []; for (let k = 0; k < n - 1; k++) { const g = []; for (let i = 0; i < n / 2; i++) { const x = a[i], y = a[n - 1 - i]; g.push((i ? i % 2 : k % 2) ? { h: x, a: y } : { h: y, a: x }); } R.push(g); a.splice(1, 0, a.pop()); } return [...R, ...R.map(g => g.map(f => ({ h: f.a, a: f.h })))]; }

export const team = (C, id) => { const c = C.clubs[id], p = id === C.me ? selection(c.players, c.form) : lineup(c.players, c.form); return dress({ ...c, players: p }); };
// The side you picked, with anyone injured swapped for the best man available.
export function selection(players, form) { const L = players.slice(), slots = ['GK', ...FORMATIONS[form].map(x => x[0])]; for (let i = 0; i < 11; i++) if (L[i]?.inj) { let b = -1, v = -1; for (let j = 11; j < L.length; j++) { if (L[j].inj || (L[j].role === 'GK') !== (i === 0)) continue; const q = L[j].ovr + (L[j].role === slots[i] ? 8 : 0); if (q > v) { v = q; b = j; } } if (b > 0) [L[i], L[b]] = [L[b], L[i]]; } const fit = L.slice(11).filter(d => !d.inj), out = L.slice(11).filter(d => d.inj); return [...L.slice(0, 11), ...fit, ...out]; }
export const power = (C, id) => { const c = C.clubs[id]; return sideRating({ form: c.form, players: lineup(c.players, c.form) }).ovr; };
export const table = (C, d) => Object.entries(C.tab[d]).map(([id, t]) => ({ id, ...t, gd: t.gf - t.ga })).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || (C.clubs[a.id].name < C.clubs[b.id].name ? -1 : 1));
export const place = (C) => table(C, divOf(C, C.me)).findIndex(t => t.id === C.me) + 1;

export const today = (C) => C.cal[C.day];
export const games = (C, e) => e.t === 'L' ? [...C.fix[0][e.r], ...C.fix[1][e.r]] : C.cup[e.r] || [];
export const myGame = (C, e = today(C)) => e && games(C, e).find(f => f.h === C.me || f.a === C.me);
export const next = (C) => { for (let i = C.day; i < C.cal.length; i++) { const e = C.cal[i], f = myGame(C, e); if (f) return { e, f, day: i }; if (e.t === 'C' && !C.cup[e.r]) continue; } return null; };
export const windowOpen = (C) => C.day <= 8 || C.day >= 17 && C.day <= 22;

const WG = { ST: 9, LW: 6, RW: 6, AM: 5, LM: 3.4, RM: 3.4, CM: 2.4, DM: 1.2, CB: 1, LB: .8, RB: .8, GK: .01 }, WA = { ST: 3, LW: 6, RW: 6, AM: 7, LM: 5, RM: 5, CM: 4, DM: 2.5, CB: .7, LB: 3, RB: 3, GK: .1 };
const pick = (r, L, w) => { let s = 0; for (const d of L) s += w(d); let u = r() * s; for (const d of L) if ((u -= w(d)) <= 0) return d; return L[0]; };
const stat = (C, d, id) => C.stats[d.id] || (C.stats[d.id] = { n: d.name, c: id, app: 0, g: 0, a: 0, rt: 0 });
// Plays out a game nobody watched.
export function simulate(C, f, ko) {
  const r = roll(C), T = [f.h, f.a].map(id => lineupOf(C, id)), P = T.map((L, k) => sideRating({ form: C.clubs[k ? f.a : f.h].form, players: L }).ovr + L.slice(0, 11).reduce((s, d) => s + (d.form || 0), 0) / 11 * 1.5), g = [poisson(r, 1.42 * Math.exp((P[0] - P[1]) * .062)), poisson(r, 1.14 * Math.exp((P[1] - P[0]) * .062))];
  f.s = g; if (ko && g[0] === g[1]) { const w = r() < .5 + (P[0] - P[1]) * .015 ? 0 : 1; const n = 3 + r.i(3); f.pens = w ? [n - 1, n] : [n, n - 1]; }
  T.forEach((L, k) => { const id = k ? f.a : f.h, XI = L.slice(0, 11), won = Math.sign(g[k] - g[1 - k]); for (const d of XI) { const s = stat(C, d, id); s.app++; s.rt += clamp(6.5 + won * .35 + (r() - .5) * 1.4 + (['GK', 'CB'].includes(d.role) && !g[1 - k] ? .5 : 0), 4, 9); d.fitn = Math.max(.45, (d.fitn ?? 1) - .10 - r() * .09); d.form = clamp((d.form || 0) * .8 + won * .12 + (r() - .5) * .2, -1, 1); if (r() < .012) hurt(C, d, id, r); } for (let i = 0; i < g[k]; i++) { const s = pick(r, XI, d => WG[d.role] * Math.pow(d.sho / 70, 2) + .01), a = r() < .74 ? pick(r, XI.filter(d => d !== s), d => WA[d.role] * d.pas / 70 + .01) : null; stat(C, s, id).g++; if (a) stat(C, a, id).a++; } });
  return f;
}
const lineupOf = (C, id) => id === C.me ? selection(C.clubs[id].players, C.clubs[id].form) : lineup(C.clubs[id].players, C.clubs[id].form);
function hurt(C, d, id, r) { const n = 1 + r.i(5); d.inj = n + 1; d.ban = 0; if (id === C.me) say(C, `${d.name} is injured and out for ${n} match${n > 1 ? 'es' : ''}.`); } // the day itself uses one up

// Takes the numbers from a match that was really played.
export function takeResult(C, m) {
  const f = myGame(C), r = roll(C); if (!f || f.s) return null; f.s = m.score.slice(); if (m.so) f.pens = m.so.s.slice(); const ids = [f.h, f.a], by = new Map(); for (const k of [0, 1]) for (const d of C.clubs[ids[k]].players) by.set(d.id, [d, ids[k]]);
  for (const [d0, s] of m.ps) { const q = by.get(d0.id); if (!q) continue; const [d, id] = q, t = stat(C, d, id); t.app++; t.g += s.g; t.a += s.a; t.rt += m.rate(d0); d.form = clamp((d.form || 0) * .75 + (m.rate(d0) - 6.6) * .22, -1, 1); if (s.r) { d.inj = 2; d.ban = 1; if (id === C.me) say(C, `${d.name} is suspended for the next match.`); } else if (r() < .018) hurt(C, d, id, r); }
  for (const p of m.all) { const q = by.get(p.d.id); if (q) q[0].fitn = clamp(.4 + p.stam * .6 - .08, .45, 1); } return f;
}
// Everything else that happens on a match day, then on to the next one.
export function advance(C) {
  const e = today(C); if (!e) return; const G = games(C, e), ko = e.t === 'C'; for (const f of G) if (!f.s) simulate(C, f, ko);
  if (!ko) C.fix.forEach((F, d) => { for (const f of F[e.r]) { const H = C.tab[d][f.h], A = C.tab[d][f.a], [x, y] = f.s; H.p++; A.p++; H.gf += x; H.ga += y; A.gf += y; A.ga += x; if (x > y) { H.w++; A.l++; H.pts += 3; } else if (x < y) { A.w++; H.l++; A.pts += 3; } else { H.d++; A.d++; H.pts++; A.pts++; } } });
  else if (e.r < 4) C.cup[e.r + 1] = pair(G.map(winner)); const mine = myGame(C, e);
  if (mine) { const k = mine.h === C.me ? 0 : 1, res = won(mine, k), opp = C.clubs[k ? mine.h : mine.a].name, d = power(C, C.me) - power(C, k ? mine.h : mine.a); C.conf = clamp(C.conf + (res > 0 ? 3 : res < 0 ? -3.2 : 0) - d * .12, 0, 100); say(C, `${res > 0 ? 'Beat' : res < 0 ? 'Lost to' : 'Drew with'} ${opp} ${mine.s[k]}-${mine.s[1 - k]}${mine.pens ? ` (${mine.pens[k]}-${mine.pens[1 - k]} on penalties)` : ''}${ko ? ', Cup ' + CUPN[e.r].toLowerCase() : ''}.`); C.budget += k ? .15 : divOf(C, C.me) ? .4 : 1.1; if (ko && res > 0) { C.budget += [.5, 1, 2, 4, 12][e.r]; if (e.r === 4) { C.conf = Math.min(100, C.conf + 20); say(C, 'You won the Touchline Cup!'); } } }
  const r = roll(C); for (const id in C.clubs) for (const d of C.clubs[id].players) { if (d.inj && !--d.inj) d.ban = 0; d.fitn = Math.min(1, (d.fitn ?? 1) + .11 + (d.sta || 70) * .0006); }
  C.day++; if (windowOpen(C) && r() < .3) makeOffer(C, r); C.offers = C.offers.filter(o => o.until >= C.day && windowOpen(C)); if (C.day >= C.cal.length) C.done = true;
}
export const winner = (f) => won(f, 0) > 0 ? f.h : f.a;
export const won = (f, k) => { const a = f.s[k], b = f.s[1 - k]; return Math.sign(a - b || (f.pens ? f.pens[k] - f.pens[1 - k] : 0)); };

// --- the market -----------------------------------------------------------------------------------
export function value(d) { const a = d.age ?? 26, f = a <= 21 ? 1.45 : a <= 25 ? 1.2 : a <= 29 ? 1 : a <= 32 ? .58 : .28, v = Math.exp((d.ovr - 60) / 5.9) * .85 * f * (1 + Math.max(0, (d.pot || d.ovr) - d.ovr) * .035); return v > 10 ? Math.round(v) : Math.round(v * 20) / 20 || .05; }
export function asking(C, id, d) { const c = C.clubs[id], key = lineup(c.players, c.form).indexOf(d); return Math.round(value(d) * (key < 11 && key >= 0 ? 1.4 : 1.12) * 20) / 20; }
export function market(C, { q = '', role = '', max = Infinity, sort = 'ovr' } = {}) { const s = q.toLowerCase(), out = []; for (const id in C.clubs) { if (id === C.me) continue; for (const d of C.clubs[id].players) if ((!role || d.role === role) && (!s || `${d.first} ${d.name} ${C.clubs[id].name}`.toLowerCase().includes(s)) && value(d) <= max) out.push({ d, id }); } return out.sort((a, b) => sort === 'value' ? value(b.d) - value(a.d) : sort === 'pot' ? (b.d.pot || b.d.ovr) - (a.d.pot || a.d.ovr) : b.d.ovr - a.d.ovr); }
export function buy(C, id, d, bid) {
  const seller = C.clubs[id], mine = C.clubs[C.me]; if (!windowOpen(C)) return { ok: 0, why: 'The transfer window is shut.' }; if (!seller?.players.includes(d)) return { ok: 0, why: 'He has already moved.' }; if (!(bid > 0) || bid > C.budget) return { ok: 0, why: 'You cannot afford that.' }; if (mine.players.length >= 32) return { ok: 0, why: 'Your squad is full. Sell someone first.' };
  if (seller.players.length <= 16 || d.role === 'GK' && seller.players.filter(p => p.role === 'GK').length < 2) return { ok: 0, why: `${seller.name} have nobody to replace him and will not sell.` }; if (d.ovr > power(C, C.me) + 7) return { ok: 0, why: `${d.name} wants to play at a higher level.` };
  const ask = asking(C, id, d); if (bid < ask) return { ok: 0, ask, why: bid > ask * .85 ? `Close. ${seller.name} want ${money(ask)}.` : `${seller.name} turned that down flat.` };
  seller.players.splice(seller.players.indexOf(d), 1); C.budget -= bid; join(C, mine, d); if (C.stats[d.id]) C.stats[d.id].c = C.me; say(C, `Signed ${d.name} from ${seller.name} for ${money(bid)}.`); return { ok: 1 };
}
const join = (C, club, d) => { if (club.players.some(p => p.num === d.num)) { let n = 2; while (club.players.some(p => p.num === n)) n++; d.num = n; } club.players.push(d); };
export function sell(C, d, to, fee) { const mine = C.clubs[C.me]; if (mine.players.length <= 16) return { ok: 0, why: 'You need at least 16 players.' }; if (d.role === 'GK' && mine.players.filter(p => p.role === 'GK').length < 2) return { ok: 0, why: 'You need a goalkeeper.' }; const i = mine.players.indexOf(d); if (i < 0 || !C.clubs[to]) return { ok: 0, why: 'He is not yours to sell.' }; mine.players.splice(i, 1); if (i < 11) mine.players = refill(mine, i); join(C, C.clubs[to], d); C.budget += fee; C.offers = C.offers.filter(o => o.pid !== d.id); if (C.stats[d.id]) C.stats[d.id].c = to; say(C, `Sold ${d.name} to ${C.clubs[to].name} for ${money(fee)}.`); return { ok: 1 }; }
// a gap in the eleven goes to the best reserve for that position
const refill = (c, i) => { const L = c.players.slice(0, 10), R = c.players.slice(10), role = ['GK', ...FORMATIONS[c.form].map(x => x[0])][i]; let b = 0, v = -1; R.forEach((d, j) => { const q = d.ovr + (d.role === role ? 12 : 0) - ((d.role === 'GK') !== (i === 0) ? 90 : 0); if (q > v) { v = q; b = j; } }); const [m] = R.splice(b, 1); L.splice(i, 0, m); return [...L, ...R]; };
export function quickSale(C, d) { if (!windowOpen(C)) return { ok: 0, why: 'The transfer window is shut.' }; const r = roll(C), ids = Object.keys(C.clubs).filter(id => id !== C.me && C.clubs[id].players.length < 32); return sell(C, d, ids[r.i(ids.length)], Math.round(value(d) * .8 * 20) / 20); }
function makeOffer(C, r) { const mine = C.clubs[C.me].players, d = pick(r, mine, p => Math.pow(p.ovr / 70, 5)), ids = Object.keys(C.clubs).filter(id => id !== C.me && C.clubs[id].players.length < 30 && Math.abs(power(C, id) - d.ovr) < 9); if (!ids.length || C.offers.some(o => o.pid === d.id)) return; const to = ids[r.i(ids.length)], fee = Math.round(value(d) * (.9 + r() * .55) * 20) / 20; C.offers.push({ pid: d.id, to, fee, until: C.day + 3 }); say(C, `${C.clubs[to].name} have offered ${money(fee)} for ${d.name}.`); }

// --- summer -----------------------------------------------------------------------------------------
export function endSeason(C) {
  if (!C.done) return null; const d0 = divOf(C, C.me), pos = place(C), T = [table(C, 0), table(C, 1)], champ = T[d0][0].id === C.me, cup = winner(C.cup[4][0]), scorers = Object.values(C.stats).sort((a, b) => b.g - a.g || a.app - b.app), prize = Math.round((d0 ? 10 : 34) * (1.35 - pos / 16)); C.conf = clamp(C.conf + (C.target - pos) * 4 + (champ ? 25 : 0), 0, 100);
  const up = T[1].slice(0, 3).map(t => t.id), down = T[0].slice(-3).map(t => t.id), sum = { season: C.season, div: d0, pos, target: C.target, champ, cup: cup === C.me, cupWinner: C.clubs[cup].name, winner: C.clubs[T[0][0].id].name, top: scorers[0] && { ...scorers[0] }, prize, up: up.includes(C.me), down: down.includes(C.me) }; C.history.push(sum); C.divs = [[...C.divs[0].filter(id => !down.includes(id)), ...up], [...C.divs[1].filter(id => !up.includes(id)), ...down]]; C.budget += prize;
  const r = roll(C); for (const id in C.clubs) { const c = C.clubs[id]; c.players = c.players.map(d => grow(C, d, r)); if (id !== C.me) { while (c.players.length < 18) c.players.push(youth(C, c, r)); c.players = lineup(c.players, c.form); } }
  for (let i = 0; i < 2 && C.clubs[C.me].players.length < 32; i++) { const y = youth(C, C.clubs[C.me], r); C.clubs[C.me].players.push(y); say(C, `${y.first} ${y.name}, ${y.age}, ${y.role}, has come through the academy.`); }
  C.season++; sum.sacked = C.conf < 12; C.conf = Math.max(C.conf, 35); if (sum.sacked) C.sacked = 1; startSeason(C); say(C, `Season ${C.season} begins. The board expects ${ordinal(C.target)} or better.`); return sum;
}
export const ordinal = (n) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
function grow(C, d, r) {
  const s = C.stats[d.id], app = s?.app || 0, rt = app ? s.rt / app : 0; d.fitn = 1; d.inj = 0; d.form = 0; if (d.age === undefined) return d; d.age++; let g = 0; const room = Math.max(0, (d.pot || d.ovr) - d.ovr);
  if (d.age <= 23) g = Math.min(room, r() * 2.2 + app / 14 + (rt > 7 ? 1 : 0)); else if (d.age <= 29) g = Math.min(room + (rt > 7.2 ? 1 : 0), r() * 1.1 + (rt > 7 ? .8 : 0)); else if (d.age > 31) g = -r() * (d.age - 30) * .75; g = Math.round(g);
  if (d.age > 34 && r() < (d.age - 33) * .22) { if (C.clubs[C.me].players.includes(d)) say(C, `${d.name} has retired.`); const y = youth(C, { players: [] }, r, d.role); y.num = d.num; y.ovr = Math.max(y.ovr, d.ovr - 9); return y; }
  if (g) { d.ovr = clamp(d.ovr + g, 40, 96); for (const k of ['sho', 'pas', 'dri', 'def', 'phy']) d[k] = clamp(d[k] + g, 12, 97); d.pac = clamp(d.pac + (g > 0 ? Math.ceil(g / 2) : g * 1.4 | 0), 25, 97); d.acc = clamp(d.acc + (g > 0 ? Math.ceil(g / 2) : g * 1.4 | 0), 25, 97); if (d.gk) d.gk = clamp(d.gk + g, 40, 96); for (const k of ['gdi', 'gha', 'gre', 'gpo', 'fin', 'lon', 'cro', 'tac', 'hea', 'lpa']) if (d[k]) d[k] = clamp(d[k] + g, 5, 97); } return d;
}
function youth(C, c, r, role) { const R = role || ['GK', 'CB', 'LB', 'RB', 'CM', 'DM', 'AM', 'LW', 'RW', 'ST'][r.i(10)], base = 58 + r.i(9), d = makePlayer(r, R, base, 0, `y${C.uid++}`); d.age = 16 + r.i(3); d.pot = Math.min(94, base + 8 + r.i(20)); d.fitn = 1; d.inj = 0; d.form = 0; let n = 30; while (c.players.some(p => p.num === n)) n++; d.num = n; return d; }
// Out of work: three modest clubs will take you on.
export const jobs = (C) => Object.keys(C.clubs).filter(id => id !== C.me).sort((a, b) => power(C, a) - power(C, b)).slice(0, 3);
export function takeJob(C, id) { C.me = id; C.sacked = 0; C.conf = 55; C.offers = []; C.budget = Math.round(clamp(Math.exp((power(C, id) - 62) / 7) * 2.2, 2, 60)); const D = divOf(C, id), rank = C.divs[D].slice().sort((a, b) => power(C, b) - power(C, a)).indexOf(id) + 1; C.target = Math.min(13, rank + 2); C.clubs[id].players = lineup(C.clubs[id].players, C.clubs[id].form); say(C, `You are the new manager of ${C.clubs[id].name}.`); }
