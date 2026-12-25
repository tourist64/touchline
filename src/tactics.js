// How a side likes to play.
// wid: how far they spread | web: how far apart they offer themselves | cross: how readily they cross | runs: how often somebody goes
export const STYLE = {
  balanced: { name: 'Balanced', wid: 1, web: 1, cross: 1, runs: 1 },
  possession: { name: 'Keep the ball', wid: 1.04, web: 0.88, cross: .7, runs: .8 },
  direct: { name: 'Direct', wid: .96, web: 1.12, cross: 1.1, runs: 1.25 },
  wings: { name: 'Down the wings', wid: 1.12, web: 1.1, cross: 1.7, runs: 1 },
  counter: { name: 'Counter-attack', wid: 1, web: 1.05, cross: .9, runs: 1.1 },
};
export const styleOf = (t) => STYLE[t.style] ? t.style : t.poss > .72 ? 'possession' : t.poss < .45 ? t.press > .7 ? 'direct' : 'counter' : t.players.slice(1, 11).filter(p => ['LW', 'RW', 'LM', 'RM'].includes(p.role) && p.pac > 82).length > 1 ? 'wings' : 'balanced';
export const Tactics = {
  // The computer's manager changes his mind with the score and the clock.
  manage(S) { if (this.isHuman(S.k) || this.so || this.prac) return; const t = this.minute(), g = this.score[S.k] - this.score[1 - S.k]; S.mental = g < 0 && t > 68 || g < -1 && t > 45 ? 1 : g > 0 && t > 78 || g > 2 ? -1 : 0; S.line = S.mental > 0 ? 1 : S.mental < 0 ? -1 : 0; S.press = S.line; },
};
