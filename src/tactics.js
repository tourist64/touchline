// How a side likes to play, in the terms the engine has: how far up and how wide with the ball and without it.
export const STYLE = { balanced: { name: 'Balanced', v: [0, 0, 0, 0] }, possession: { name: 'Keep the ball', v: [-.06, .05, .05, 0] }, direct: { name: 'Direct', v: [.08, 0, -.05, 0] }, wings: { name: 'Down the wings', v: [.03, 0, .1, .05] }, counter: { name: 'Counter-attack', v: [.08, -.12, 0, -.08] } };
export const styleOf = (t) => STYLE[t.style] ? t.style : t.poss > .72 ? 'possession' : t.poss < .45 ? t.press > .7 ? 'direct' : 'counter' : t.players.slice(1, 11).filter(p => ['LW', 'RW', 'LM', 'RM'].includes(p.role) && p.pac > 82).length > 1 ? 'wings' : 'balanced';
// the engine's own settings first, then what the manager has changed
export const leans = (S) => { const v = (STYLE[S.style] || STYLE.balanced).v, m = S.mental, l = S.line; return [.9 + v[0] + m * .1, .75 + v[1] + m * .04 + l * .12, .9 + v[2], .8 + v[3] - l * .02].map(x => Math.max(.3, Math.min(1.15, x))); };
