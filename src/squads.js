// Reads a player list (CSV or JSON) the user picks from their own disk and turns it into playable
// clubs. Nothing is uploaded: the result is kept in this browser only.
import { rng } from './util.js';
import { FORMATIONS, NUMS, ROLES, clean, dress, lineup, lookFor, makePlayer } from './teams.js';

export function parseCSV(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const nl = text.indexOf('\n'), head = nl < 0 ? text : text.slice(0, nl), sep = [',', ';', '\t'].sort((a, b) => head.split(b).length - head.split(a).length)[0], rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"' && cell === '') quoted = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.length > 1 || row[0]) rows.push(row); row = []; }
    else cell += c;
  }
  row.push(cell); if (row.length > 1 || row[0]) rows.push(row);
  if (rows.length < 2) return [];
  const keys = rows[0].map(k => k.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'));
  return rows.slice(1).map(r => { const o = {}; keys.forEach((k, i) => { o[k] = (r[i] ?? '').trim(); }); return o; });
}

// Column names differ between lists, so each value is looked up under the names people use for it.
const NAMES = {
  club: ['club_name', 'club', 'team', 'team_name'], league: ['league_name', 'league'], ovr: ['rating', 'overall', 'ovr', 'overall_rating'], pos: ['position', 'player_positions', 'pos', 'best_position'], id: ['base_id', 'stats_id', 'player_id', 'id', 'sofifa_id'], sid: ['stats_id'], num: ['number', 'club_jersey_number', 'shirt', 'num'],
  height: ['height', 'height_cm'], age: ['age'], pot: ['potential'], foot: ['foot', 'preferred_foot'], wf: ['weak_foot'], skill: ['skill_moves', 'skill'], nat: ['nation_name', 'nationality', 'nationality_name', 'nation', 'country'],
  pac: ['pac', 'pace'], sho: ['sho', 'shooting'], pas: ['pas', 'passing'], dri: ['dri', 'dribbling'], def: ['def', 'defending'], phy: ['phy', 'physic', 'physical'],
  acc: ['acceleration', 'movement_acceleration'], sta: ['stamina', 'power_stamina'], hea: ['heading', 'heading_accuracy', 'attacking_heading_accuracy'], cro: ['crossing', 'attacking_crossing'], fka: ['free_kick_accuracy', 'skill_fk_accuracy'], pen: ['penalties', 'mentality_penalties'], lon: ['long_shots', 'power_long_shots'], fin: ['finishing', 'attacking_finishing'], cur: ['curve', 'skill_curve'], jum: ['jumping', 'power_jumping'], str: ['strength', 'power_strength'], agi: ['agility', 'movement_agility'], lpa: ['long_passing', 'skill_long_passing'], itc: ['interceptions', 'mentality_interceptions'], tac: ['standing_tackle', 'defending_standing_tackle'], agg: ['aggression', 'mentality_aggression'],
  gdi: ['gk_diving', 'goalkeeping_diving'], gha: ['gk_handling', 'goalkeeping_handling'], gre: ['gk_reflexes', 'goalkeeping_reflexes'], gpo: ['gk_positioning', 'goalkeeping_positioning'], gki: ['gk_kicking', 'goalkeeping_kicking'],
};
const EXTRA = ['hea', 'cro', 'fka', 'pen', 'lon', 'fin', 'cur', 'jum', 'str', 'agi', 'lpa', 'itc', 'tac', 'agg', 'gdi', 'gha', 'gre', 'gpo', 'gki'];
const POS = { GK: 'GK', G: 'GK', CB: 'CB', LCB: 'CB', RCB: 'CB', LB: 'LB', LWB: 'LB', RB: 'RB', RWB: 'RB', CDM: 'DM', DM: 'DM', LDM: 'DM', RDM: 'DM', CM: 'CM', LCM: 'CM', RCM: 'CM', CAM: 'AM', AM: 'AM', LM: 'LM', RM: 'RM', LW: 'LW', RW: 'RW', ST: 'ST', CF: 'ST', LS: 'ST', RS: 'ST', FW: 'ST', DF: 'CB', MF: 'CM' };
const role = (s) => POS[String(s || '').trim().toUpperCase()], hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

export function readPlayer(row) {
  const get = (k) => { for (const n of NAMES[k]) if (row[n] !== undefined && row[n] !== '') return row[n]; }, n = (k, lo = 1, hi = 99) => { const v = parseFloat(get(k)); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : undefined; };
  const ps = String(get('pos') || '').split(/[,/ ]+/).map(role).filter(Boolean), ovr = n('ovr', 20); if (!ps.length || !ovr) return null;
  let first = clean(row.first_name || '', 24), last = clean(row.common_name || row.short_name || '', 24); const full = clean(row.full_name || row.long_name || row.name || row.player_name || row.player || '', 40);
  if (last) first = ''; else if (row.last_name) { last = clean(row.last_name, 24); } else { if (full.includes(',')) { const [a, b] = full.split(','); last = clean(a, 24); first = first || clean(b, 24); } else last = clean(full, 24) || first; }
  if (!last) return null; const key = String(get('id') || last + ovr), r = rng(hash(key)), R = ps[0], gk = R === 'GK', alt = [...new Set([...ps.slice(1), ...[row.position_alt, row.position_alt_2, row.position_alt_3].map(role).filter(Boolean)])].filter(x => x !== R);
  const d = { id: 'i' + clean(key, 20), name: last, first, num: n('num'), role: R, alt, ovr, foot: /^l/i.test(get('foot') || '') ? -1 : 1, wf: n('wf', 1, 5) ?? 3, skill: n('skill', 1, 5) ?? 2 };
  const base = makePlayerStats(R, ovr); for (const k of ['pac', 'sho', 'pas', 'dri', 'def', 'phy']) d[k] = n(k) ?? base[k];
  d.gk = gk ? ovr : 0; d.acc = n('acc') ?? d.pac; d.sta = n('sta') ?? (gk ? 60 : 72); if (gk && n('acc')) d.pac = n('acc'); for (const k of EXTRA) { const v = n(k); if (v !== undefined) d[k] = v; }
  const age = n('age', 15, 50), pot = n('pot'); if (age) d.age = age; if (pot) d.pot = pot; const nat = clean(get('nat'), 24); if (nat) d.nat = nat;
  let h = parseFloat(get('height')); if (!Number.isFinite(h)) h = 0; if (h > 100) h /= 100; else if (h >= 4 && h < 8) h *= .3048; d.h = h > 1.4 && h < 2.2 ? h : gk ? 1.89 : R === 'CB' ? 1.86 : 1.79;
  d.look = lookFor(r); return { d, club: clean(get('club'), 26), league: clean(get('league'), 30), sid: +get('sid') || 0 };
}
const BASE = { GK: [-30, -62, -12, -42, -45, -2], CB: [-10, -34, -12, -16, 1, 2], LB: [3, -20, -5, -2, -3, -4], RB: [3, -20, -5, -2, -3, -4], DM: [-8, -14, -1, -3, 0, 1], CM: [-5, -8, 1, 1, -8, -4], AM: [-1, -3, 1, 4, -28, -12], LM: [5, -6, -3, 2, -25, -12], RM: [5, -6, -3, 2, -25, -12], LW: [7, -3, -4, 4, -35, -14], RW: [7, -3, -4, 4, -35, -14], ST: [2, 2, -12, 0, -38, 0] };
const makePlayerStats = (R, o) => { const [pac, sho, pas, dri, def, phy] = BASE[R].map(x => Math.max(12, Math.min(97, o + x))); return { pac, sho, pas, dri, def, phy }; };

const HUE = ['#c8213a', '#1f4fa8', '#0f7a4a', '#f0c020', '#1a1c22', '#6fb4e8', '#f4f4f0', '#6b1f3c', '#ef7422', '#4b2a86'], PAT = ['plain', 'plain', 'stripes', 'hoops', 'half', 'fade', 'pin', 'chev', 'sash', 'band'];
export function abbrOf(name, used) { const w = name.normalize('NFD').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase().split(' ').filter(x => x && !['FC', 'CF', 'SC', 'AC', 'AS', 'DE', 'CLUB', 'THE'].includes(x)); const s = (w.join('') || 'CLB').padEnd(3, 'X'), c = [w.length > 2 ? w[0][0] + w[1][0] + w[2][0] : s.slice(0, 3), w.length > 1 ? w[0][0] + w[1].slice(0, 2).padEnd(2, w[0][1] || 'X') : s.slice(0, 3), s.slice(0, 3)]; for (const q of c) if (!used.has(q)) { used.add(q); return q; } for (let i = 2; ; i++) { const q = s.slice(0, 2) + i; if (!used.has(q)) { used.add(q); return q; } } }

// rows -> { clubs, players, skipped }. Clubs too short for a match day go to the player pool only.
export function buildClubs(rows, src = 'import') {
  const best = new Map(); let skipped = 0;
  for (const row of rows) { const p = readPlayer(row); if (!p) { skipped++; continue; } const o = best.get(p.d.id); if (!o) best.set(p.d.id, p); else { skipped++; if (p.sid && p.sid < o.sid) best.set(p.d.id, p); } } // one entry per person, the ordinary one
  const by = new Map(); for (const p of best.values()) { p.d.club = p.club; if (!p.club) continue; if (!by.has(p.club)) by.set(p.club, []); by.get(p.club).push(p); }
  const used = new Set(), clubs = [], list = [...by.entries()].map(([name, L]) => ({ name, L: L.sort((a, b) => b.d.ovr - a.d.ovr) })).filter(({ L }) => L.length >= 14).sort((a, b) => str(b.L) - str(a.L));
  for (const { name, L } of list) {
    const r = rng(hash(name)), a = HUE[r.i(HUE.length)]; let c = HUE[r.i(HUE.length)]; if (c === a) c = a === '#f4f4f0' ? '#1f4fa8' : '#f4f4f0'; const aw = a === '#f4f4f0' ? ['#1a1c22', '#101216', '#f4f4f0'] : ['#f4f4f0', '#dfe2e6', a], abbr = abbrOf(name, used);
    let sq = L.map(p => p.d), gks = sq.filter(d => d.role === 'GK'); sq = [...gks.slice(0, 3), ...sq.filter(d => d.role !== 'GK').slice(0, 27)]; if (!gks.length) { const g = makePlayer(r, 'GK', Math.max(40, sq[8].ovr - 12), 1, 'y' + abbr); g.name = 'Academy keeper'; g.first = ''; sq.unshift(g); }
    const lgs = L.filter(p => p.league && p.league !== 'League'), lg = lgs.length > L.length / 2 ? lgs[0].league : '', form = bestShape(sq); const t = { id: 'c' + abbr + (hash(name) % 1e5), name, abbr, form, kit: { a, b: c, c, pat: PAT[r.i(PAT.length)], aw }, badge: { shape: r.i(3), mark: r.i(4) }, lg: lg || 'Imported clubs', src, players: lineup(sq, form) }; number(t.players); clubs.push(dress(t));
  }
  return { clubs, players: [...best.values()].map(p => p.d), skipped };
}
const str = (L) => L.slice(0, 16).reduce((s, p) => s + p.d.ovr, 0);
export function bestShape(sq, from = ['4-3-3', '4-2-3-1', '4-4-2', '3-5-2', '4-1-2-1-2', '3-4-3']) { let b = '4-3-3', bv = -1; for (const f of from) { const L = lineup(sq, f), slots = ['GK', ...FORMATIONS[f].map(x => x[0])]; let v = 0; L.slice(0, 11).forEach((d, i) => { v += d.ovr * (d.role === slots[i] ? 1.02 : d.alt?.includes(slots[i]) ? 1 : .94); }); if (v > bv) { bv = v; b = f; } } return b; }
export function number(players) { const used = new Set(); for (const d of players) if (d.num && !used.has(d.num)) used.add(d.num); else d.num = 0; let i = 0; for (const d of players) { if (d.num) continue; while (i < NUMS.length && used.has(NUMS[i])) i++; let n = NUMS[i]; if (!n) { n = 12; while (used.has(n)) n++; } d.num = n; used.add(n); } return players; }
export function readFile(text) { const s = text.trimStart(); if (s[0] === '[' || s[0] === '{') { const j = JSON.parse(s), a = Array.isArray(j) ? j : j.players || j.data; if (!Array.isArray(a)) throw new Error('no list of players in that file'); return a.map(o => { const q = {}; for (const k in o) q[k.toLowerCase().replace(/[^a-z0-9]+/g, '_')] = o[k] === null ? '' : String(o[k]); return q; }); } return parseCSV(text); }
export { ROLES };
