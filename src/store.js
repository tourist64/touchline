// Big things (imported squads, careers) live in IndexedDB; if that is blocked the game still runs.
const open = () => new Promise((ok, no) => { const q = indexedDB.open('touchline', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
let db = null; const run = async (mode, f) => { db = db || open(); const d = await db; return new Promise((ok, no) => { const t = d.transaction('kv', mode), r = f(t.objectStore('kv')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
export const load = async (k) => { try { return await run('readonly', s => s.get(k)); } catch (e) { return undefined; } };
export const store = async (k, v) => { try { await run('readwrite', s => v === undefined || v === null ? s.delete(k) : s.put(v, k)); return true; } catch (e) { console.warn('could not save', k, e); return false; } };
