// Every club the game knows: the built-in ones, any you edited, any you made, and any you imported.
import { TEAMS, dress, plain } from './teams.js';
import { load, store } from './store.js';
import { buildClubs, readFile } from './squads.js';
const copy = (o) => JSON.parse(JSON.stringify(o));
export class DB {
  constructor() { this.edits = {}; this.custom = []; this.imp = null; this.cache = new Map(); }
  async open() { try { this.edits = await load('edits') || {}; this.custom = await load('custom') || []; this.imp = await load('import') || null; this.reset(); this.all(); } catch (e) { console.warn('saved clubs could not be read', e); this.edits = {}; this.custom = []; this.imp = null; this.reset(); } }
  reset() { this.cache.clear(); this.list = null; this.pl = null; }
  all() { if (this.list) return this.list; const L = [...this.custom.map(t => ({ ...t, lg: 'My clubs' })), ...TEAMS.map(plain), ...(this.imp?.clubs || [])]; return this.list = L.map(t => { const d = dress({ ...(this.edits[t.id] || t), id: t.id, lg: t.lg }); this.cache.set(d.id, d); return d; }); }
  get(id) { this.all(); return this.cache.get(id) || this.list.find(t => t.id === 'RMA') || this.list[0]; }
  has(id) { this.all(); return this.cache.has(id); }
  leagues() { const m = new Map(); for (const t of this.all()) { if (!m.has(t.lg)) m.set(t.lg, []); m.get(t.lg).push(t); } return m; }
  pool() { if (this.pl) return this.pl; const seen = new Set(), out = []; const put = (d, c) => { if (!seen.has(d.id)) { seen.add(d.id); out.push({ d, club: c }); } }; for (const t of this.all()) if (!t.custom) t.players.forEach(d => put(d, t.name)); for (const d of this.imp?.players || []) put(d, d.club || 'No club'); return this.pl = out.sort((a, b) => b.d.ovr - a.d.ovr); }
  save(t) { const p = copy(plain(t)); if (p.custom) { const i = this.custom.findIndex(c => c.id === p.id); if (i < 0) this.custom.push(p); else this.custom[i] = p; this.reset(); return store('custom', this.custom); } this.edits[p.id] = p; this.reset(); return store('edits', this.edits); }
  remove(id) { this.custom = this.custom.filter(c => c.id !== id); delete this.edits[id]; this.reset(); store('edits', this.edits); return store('custom', this.custom); }
  edited(id) { return !!this.edits[id]; }
  copyOf(id) { return copy(plain(this.get(id))); }
  async take(text, name) { const rows = readFile(text), r = buildClubs(rows); if (!r.clubs.length) throw new Error(rows.length ? `read ${rows.length} rows but found no club with at least 14 players. The list needs a club, a position and a rating for each player` : 'that file has no player rows'); this.imp = { name, clubs: r.clubs.map(plain), players: r.players }; for (const c of this.imp.clubs) delete this.edits[c.id]; this.reset(); const kept = await store('import', this.imp); return { ...r, kept }; }
  forget() { const ids = new Set((this.imp?.clubs || []).map(c => c.id)); this.imp = null; for (const id of ids) delete this.edits[id]; this.reset(); store('edits', this.edits); return store('import', null); }
}
