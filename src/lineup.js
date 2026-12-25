// Players standing in the ground behind the menus: no match, just the shape of one for the camera and board.
export class Lineup {
  constructor(teams) { this.state = 'pose'; this.sides = teams.map((t, k) => ({ t, k, pl: t.players.slice(0, 11).map((d, i) => ({ d, team: k, i, gk: i === 0, x: 0, y: 0, z: 0, vx: 0, vz: 0, face: 0, stam: 1, off: true })) })); this.all = [...this.sides[0].pl, ...this.sides[1].pl]; this.b = { x: 0, y: .11, z: 0, vx: 0, vz: 0 }; this.humans = []; this.score = [0, 0]; this.dir = [1, -1]; this.ev = []; this.t = this.st = this.poss = 0; this.owner = null; }
  minute() { return 0; } cap() { return 45; }
}
