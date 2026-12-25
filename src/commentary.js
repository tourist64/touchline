// The commentary box. Watches the match and decides what is worth saying: a lead commentator on the play and
// an analyst between times. Something big cuts off something small; nothing is repeated until its category
// has been used up; and they know when to say nothing.
const R = Math.random;
import LINES from '../tools/lines.json' with { type: 'json' };
// The words behind each recording, for subtitles.
const words = (ids) => ids.map(i => { const [k, n] = i.split('/'); return /^[nt]\d$/.test(k) ? n : LINES[k]?.[n] || ''; }).filter(Boolean).join(' ').replace(/ ([,.!?])/g, '$1');
export class Commentary {
  constructor(au) { this.au = au; this.deck = {}; this.t = 0; this.reset(); }
  reset() { this.cur?.p?.stop?.(); this.cur = null; this.q = null; this.said = -9; this.cool = {}; this.who = null; this.tok = (this.tok || 0) + 1; this.an = 9; this.pen = 0; this.last = ''; }
  // The next line of a category, from a shuffled deck.
  line(k) { let D = this.deck[k]; if (!D?.length) { D = []; for (let i = 0; this.au.has(`${k}/${i}`); i++) D.push(`${k}/${i}`); for (let i = D.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [D[i], D[j]] = [D[j], D[i]]; } if (D.length > 1 && D[D.length - 1] === this.last) D.reverse(); this.deck[k] = D; } return this.last = D.pop(); }
  name(p, m = 0) { const id = `n${m}/${p?.d.name}`, calm = `n0/${p?.d.name}`; return this.au.has(id) ? id : this.au.has(calm) ? calm : null; }
  team(t, m = 0) { const id = `t${m}/${t.name}`; return this.au.has(id) ? id : null; }
  ok(k, s) { if (this.t < (this.cool[k] || 0)) return false; this.cool[k] = this.t + s; return true; }
  // pri: 1 idle talk .. 10 a goal. wait: how long it may queue behind what is being said. after: a pause first.
  say(ids, pri, o = {}) {
    ids = [].concat(ids).filter(Boolean); if (!ids.length || !this.au.c || !this.au.clips || !this.au.com) return false; const c = this.cur, busy = c && this.t < c.end; if (busy && pri <= c.pri || o.after) { if (o.wait && (!this.q || pri >= this.q.pri)) this.q = { ids, pri, o: { ...o, after: 0 }, from: this.t + (o.after || 0), by: this.t + (o.after || 0) + o.wait }; return !!o.wait; }
    if (busy) c.p?.stop(); const tok = ++this.tok, me = this.cur = { pri, end: this.t + 1.2, p: null }; this.said = this.t; this.au.speak(ids, o.gap).then(p => { if (!p) { me.end = 0; return; } if (tok !== this.tok) { p.stop(); return; } me.p = p; me.end = this.t + p.end - this.au.c.currentTime; if (this.onLine) this.onLine(words(ids), me.end - this.t); this.said = me.end; if (o.then) this.q = { ...o.then, from: me.end + (o.then.gap ?? .5), by: me.end + 6 }; }); return true;
  }
  then(ids, pri = 4, gap = .5) { return { ids: [].concat(ids).filter(Boolean), pri, o: {}, gap }; }
  on(e, m) {
    const L = (k) => this.line(k), nm = (p, x) => this.name(p, x), g = m.score; if (m.prac) return; const late = m.minute() > 84 && m.period === 2 || m.period === 4;
    switch (e.type) {
      case 'set': if (e.kind === 'kickoff') { if (m.st < .1 && m.clock < 1) this.say(L(m.period === 2 ? 'second' : 'kickoff'), 5, { wait: 3, after: .8 }); } else if (e.kind === 'pen' && !m.so) this.say([nm(m.sp.p, 0), L('pentake')], 6, { wait: 4, after: 1 }); else if (e.direct) this.say([R() < .6 && nm(m.sp.p, 0), L('fkdanger')], 5, { wait: 3, after: .6 }); else if (e.kind === 'corner' && R() < .55) this.say(L('cornertake'), 3, { wait: 2, after: 1 }); break;
      case 'kick': if (e.lob && m.flight?.cross) this.say(L('cross'), 4); break;
      case 'shot': { this.pen = m.sp?.kind === 'pen' && m.st < 1 ? 1 : 0; const f = m.flight; if (this.pen) break; if (f?.kind === 'head') this.say(L('header'), 6); else if (R() < .5 && !(this.who === e.p && this.t - this.said < 1.5)) this.say([nm(e.p, 3) || L('shot')], 6); else this.say(L(e.D > 23 ? 'longshot' : 'shot'), 6); break; }
      case 'goal': {
        const d = g[e.team] - g[1 - e.team], n = m.tally(e.p).g, x = m.flight; this.q = null; let more, an; if (e.own) { this.say(L('own'), 10, { then: this.then([this.team(m.sides[0].t, 0)], 1) }); break; }
        more = late && Math.abs(d) < 2 ? L('goallate') : n === 3 ? L('hattrick') : d === 0 ? L('goalequal') : d === 1 ? L('goallead') : d > 2 ? L('goalmore') : d < 0 ? L('goalback') : n === 2 ? L('brace') : this.team(m.sides[e.team].t, 2);
        an = L(x?.kind === 'free' ? 'a_fk' : x?.kind === 'head' ? 'a_head' : e.D > 22 ? 'a_long' : R() < .35 ? 'a_team' : 'a_close'); this.say([L(this.pen ? 'penin' : 'goal'), nm(e.p, 3), more], 10, { gap: .22 }); if (!this.pen) this.q = { ids: [an], pri: 9, o: {}, from: this.t + 6.4, by: this.t + 12 }; break;
      }
      case 'save': if (this.pen) { this.say(L('penmiss'), 9); break; } { const big = e.xg > .22 || e.v > 25; this.say([L(big ? 'bigsave' : 'save')], 7, { wait: 1, then: R() < (big ? .6 : .2) ? this.then(L('a_save'), 3, .7) : null }); } break;
      case 'miss': if (this.pen) { this.say(L('penmiss'), 9); break; } this.say(L(e.near ? 'near' : 'wide'), 7, { wait: 1.2, then: R() < .4 ? this.then(L('a_miss'), 3, .8) : null }); break;
      case 'post': this.say(L('post'), 8); break; case 'block': if (this.ok('block', 9)) this.say(L('block'), 6.5, { wait: .5 }); break; case 'corner': this.say(L('corner'), 4, { wait: 2, after: .5 }); break;
      case 'foul': if (e.pen) this.say(L('pengiven'), 9); else this.say([R() < .4 && nm(e.p, 0), L('foul')], 4, { wait: 1.2, then: R() < .35 ? this.then(L('a_foul'), 2, .6) : null }); break;
      case 'yellow': if (e.n < 2) this.say([L('yellow'), nm(e.p, 0)], 5, { wait: 4, after: .7 }); break; case 'red': this.say([L('red'), nm(e.p, 1)], 9, { wait: 4 }); break; case 'offside': this.say(L('offside'), 5, { wait: 1 }); break;
      case 'tackle': if (R() < .4 && this.ok('tackle', 11)) this.say([L(e.p?.act?.type === 'slide' ? 'slide' : 'tackle'), R() < .4 && nm(e.p, 1)], 3); break; case 'skill': if (R() < .45 && this.ok('skill', 14)) this.say(L('skill'), 3); break; case 'beaten': break;
      case 'catch': if (R() < .4 && this.ok('claim', 20)) this.say(L('claim'), 3, { wait: .8 }); break; case 'advantage': this.say(L('advantage'), 4); break; case 'sub': if (this.ok('sub', 8)) this.say(L('sub'), 4, { wait: 3 }); break; case 'half': this.say(L('half'), 8, { wait: 3 }); break; case 'added': this.say(L('added'), 3, { wait: 6 }); break;
      case 'full': if (!m.so) this.say(L(g[0] === g[1] ? 'fulldraw' : 'fullwin'), 9, { wait: 3 }); else this.say(L('fullwin'), 9, { wait: 3 }); break; case 'pen': this.say(L(e.ok ? 'penin' : 'penmiss'), 8); break;
      case 'cards': break;
    }
  }
  intro(m) { this.reset(); const [a, b] = m.sides; this.say([this.line('intro'), this.team(a.t), this.line('against'), this.team(b.t)], 4, { gap: .16 }); }
  tick(dt, m, live) {
    this.t += dt; const q = this.q; if (q && this.t >= q.from) { if (this.t > q.by) this.q = null; else if (!this.cur || this.t >= this.cur.end) { this.q = null; this.say(q.ids, q.pri, q.o); } } if (!live || m.prac || m.state !== 'play' || m.so) return; const o = m.owner, still = this.t - this.said, min = m.minute();
    // Calling the play: who has it, a little more keenly the nearer he gets to goal.
    if (o && o !== this.who && m.t - (o.gotAt || 0) > .12) { this.who = o; const u = o.x * m.dir[o.team], box = u > 34 && Math.abs(o.z) < 18; if (still > (box ? .25 : u > 15 ? .8 : 1.5) && R() < (box ? .85 : u > 10 ? .6 : .42)) { const n = this.name(o, box ? 3 : u > 12 ? 1 : 0); if (n) { let more = null; if (!box && still > 3 && R() < .35) more = m.t - (m.turnover || -9) < 3 && u > -8 && this.ok('counter', 45) ? 'counter' : Math.abs(o.z) > 20 && u > 12 && this.ok('wing', 30) ? 'wing' : u > 12 && this.ok('attack', 16) ? 'attack' : u < 5 && this.ok('build', 24) ? 'build' : null; this.say([n, more && this.line(more)], box ? 3 : 2, { gap: .25 }); return; } } }
    if (still > 7.5 && !(o && o.x * m.dir[o.team] > 26) && this.ok('idle', 6)) { // nothing much on: fill in, or let the crowd do it
      const d = Math.abs(m.score[0] - m.score[1]), none = !m.score[0] && !m.score[1], S = m.stats, po = S[0].poss / (S[0].poss + S[1].poss || 1), r = R(); if (r < .25) return; if (min > 80 && d < 2 && this.ok('late', 60)) return void this.say(this.line('late'), 1); if (r < .36 && none && min > 25 && this.ok('nil', 150)) return void this.say(this.line('nil'), 1); if (r < .42 && !d && min > 40 && this.ok('level', 120)) return void this.say(this.line('level'), 1); if (r < .5 && this.ok('noise', 90)) return void this.say(this.line('crowdup'), 1);
      if (r < .58 && min > 25 && Math.abs(po - .5) > .09 && this.ok('good', 150)) return void this.say([this.team(m.sides[po > .5 ? 0 : 1].t), this.line('a_good')], 1, { gap: .3 }); if (r < .62 && d > 1 && this.ok('lead', 150)) return void this.say(this.line('a_lead'), 1); if (this.ok('quiet', 15)) this.say(this.line('a_quiet'), 1);
    }
  }
}
