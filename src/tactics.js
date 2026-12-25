// How a side likes to play, in the terms the engine has: how far up and how wide with the ball and without it.
export const STYLE = { balanced: { name: 'Balanced', v: [0, 0, 0, 0] }, possession: { name: 'Short passing', v: [-.06, .05, .05, 0] }, direct: { name: 'Direct', v: [.08, 0, -.05, 0] }, wings: { name: 'Down the wings', v: [.03, 0, .1, .05] }, counter: { name: 'Counter', v: [.08, -.12, 0, -.08] } };
export const styleOf = (t) => STYLE[t.style] ? t.style : t.poss > .72 ? 'possession' : t.poss < .45 ? t.press > .7 ? 'direct' : 'counter' : t.players.slice(1, 11).filter(p => ['LW', 'RW', 'LM', 'RM'].includes(p.role) && p.pac > 82).length > 1 ? 'wings' : 'balanced';
// the engine's own settings first, then what the manager has changed
export const leans = (S) => { const v = (STYLE[S.style] || STYLE.balanced).v, m = S.mental, l = S.line; return [.9 + v[0] + m * .1, .75 + v[1] + m * .04 + l * .12, .9 + v[2], .8 + v[3] - l * .02].map(x => Math.max(.3, Math.min(1.15, x))).concat(LINE[l + 1].m); };
// how high the last line stands when the other side has the ball far up, in metres from the own goal
export const LINE = [{ name: 'Deep', m: 42 }, { name: 'Normal', m: 49 }, { name: 'High', m: 56 }];
// What a man is asked to do on top of his position: hold it, play it, or get forward from it. x: up the pitch, z: away from the middle.
const back = ['Falling back', 'Balanced', 'Overlapping'], mid = ['Holding', 'Box to box', 'Getting forward'], wide = ['Tracking back', 'Winger', 'Cutting inside'], FOCUS = { CB: ['Stopper behind', 'Defender', 'Ball carrier'], LB: back, RB: back, DM: ['Anchor', 'Holding', 'Box to box'], CM: mid, AM: ['Playmaker, drops deep', 'Playmaker', 'Shadow striker'], LM: wide, RM: wide, LW: wide, RW: wide, ST: ['False nine', 'Striker', 'On the last man'] };
export const focusName = (role, k) => FOCUS[role]?.[k + 1] || '';
export const shift = (role, k) => { if (!k) return [0, 0]; const w = /^[LR][MW]$/.test(role); return [k * (role === 'CB' ? .05 : role === 'ST' ? k < 0 ? .16 : .04 : .11), w && k > 0 ? -.24 : role === 'LB' || role === 'RB' ? k * .06 : 0]; };
