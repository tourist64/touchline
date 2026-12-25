// Original kit designs, drawn at run time.
const F = '"Barlow Condensed","Arial Narrow","Roboto Condensed",Impact,sans-serif';
export function crest(g, x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.beginPath();
  if (t.shape === 1) g.arc(0, 0, 46, 0, 7); else if (t.shape === 2) { g.moveTo(0, -50); g.lineTo(44, -25); g.lineTo(44, 25); g.lineTo(0, 52); g.lineTo(-44, 25); g.lineTo(-44, -25); } else { g.moveTo(-42, -46); g.lineTo(42, -46); g.lineTo(42, 8); g.quadraticCurveTo(38, 38, 0, 54); g.quadraticCurveTo(-38, 38, -42, 8); }
  g.closePath(); g.fillStyle = t.c1; g.fill(); g.lineWidth = 6; g.strokeStyle = t.c3 || '#fff'; g.stroke(); g.clip();
  g.fillStyle = t.c2; if (t.mark === 0) { g.fillRect(-10, -60, 20, 120); } else if (t.mark === 1) { g.beginPath(); g.moveTo(-60, 40); g.lineTo(60, -40); g.lineTo(60, -10); g.lineTo(-60, 70); g.fill(); } else if (t.mark === 2) { for (let i = -2; i < 3; i++) { g.beginPath(); g.arc(0, 60, 40 + i * 14 + 20, Math.PI, 0); g.lineWidth = 6; g.strokeStyle = t.c2; g.stroke(); } } else { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 12 : 30; g.lineTo(Math.cos(a) * r, Math.sin(a) * r - 4); } g.fill(); }
  g.fillStyle = t.c3 || '#fff'; g.font = '700 26px ' + F; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = t.c1; g.strokeText(t.abbr, 0, t.mark === 3 ? 34 : 9); g.fillText(t.abbr, 0, t.mark === 3 ? 34 : 9); g.restore();
}
export function drawKit(g, k, i, cv) {
  const W = cv.width / 2, H = cv.height / 5, y0 = i * H;
  for (let b = 0; b < 2; b++) {
    const x0 = b * W; g.save(); g.beginPath(); g.rect(x0, y0, W, H); g.clip(); g.translate(x0, y0); g.scale(W / 512, H / 512); g.fillStyle = k.a; g.fillRect(0, 0, 512, 512); g.fillStyle = k.b;
    if (k.pat === 'stripes') for (let x = 40; x < 512; x += 96) g.fillRect(x, 0, 48, 512);
    if (k.pat === 'hoops') for (let y = 30; y < 512; y += 104) g.fillRect(0, y, 512, 52);
    if (k.pat === 'half') g.fillRect(b ? 0 : 256, 0, 256, 512);
    if (k.pat === 'sash') { g.beginPath(); const f = b ? 1 : -1; g.moveTo(256 - f * 330, 30); g.lineTo(256 - f * 330 + f * 150, -40); g.lineTo(256 + f * 330, 430); g.lineTo(256 + f * 200, 520); g.fill(); }
    if (k.pat === 'fade') { const q = g.createLinearGradient(0, 120, 0, 512); q.addColorStop(0, k.a); q.addColorStop(1, k.b); g.fillStyle = q; g.fillRect(0, 0, 512, 512); }
    if (k.pat === 'band') g.fillRect(0, 170, 512, 96);
    if (k.pat === 'centre') { g.fillRect(186, 0, 140, 512); g.fillStyle = k.trim; g.fillRect(176, 0, 10, 512); g.fillRect(326, 0, 10, 512); }
    if (k.pat === 'pin') for (let x = 16; x < 512; x += 32) g.fillRect(x, 0, 4, 512);
    if (k.pat === 'chev') { g.lineWidth = 34; g.strokeStyle = k.b; for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(60, 120 + j * 62); g.lineTo(256, 210 + j * 62); g.lineTo(452, 120 + j * 62); g.stroke(); } }
    // side panels, tonal geometric print, shoulder trim
    g.globalAlpha = .05; g.fillStyle = '#000'; for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) if ((x * 7 + y * 13) % 3 === 0) { g.beginPath(); g.moveTo(x * 20, y * 20); g.lineTo(x * 20 + 20, y * 20); g.lineTo(x * 20 + 10, y * 20 + 18); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = k.trim; g.fillRect(86, 200, 7, 312); g.fillRect(419, 200, 7, 312);
    if (!b && k.team) { crest(g, 326, 150, 48, k.team.crest); g.fillStyle = k.num; g.textAlign = 'center'; g.font = '700 48px ' + F; g.save(); if (k.pat === 'stripes' || k.pat === 'hoops') { g.shadowColor = k.a; g.shadowBlur = 14; } g.fillText(k.team.sponsor, 256, 262); g.restore(); g.beginPath(); g.moveTo(170, 140); g.lineTo(186, 164); g.lineTo(202, 140); g.lineTo(194, 140); g.lineTo(186, 152); g.lineTo(178, 140); g.fill(); }
    g.restore();
  }
}
export function drawPlate(g, p, k, i) {
  const S = 384, x = (i % 6) * S, y = Math.floor(i / 6) * S; if (p.kit === 4) return; g.save(); g.beginPath(); g.rect(x, y, S, S); g.clip(); g.translate(x, y); g.textAlign = 'center'; g.fillStyle = k.num; g.lineJoin = 'round'; g.strokeStyle = k.numEdge || 'rgba(0,0,0,0)';
  let fs = 58; g.font = `700 ${fs}px ${F}`; const nm = p.name.toUpperCase(); while (g.measureText(nm).width > 340 && fs > 26) { fs -= 3; g.font = `700 ${fs}px ${F}`; } g.lineWidth = 5; g.strokeText(nm, S / 2, 62); g.fillText(nm, S / 2, 62);
  g.font = `800 300px ${F}`; g.lineWidth = 12; const n = String(p.num); g.save(); g.translate(S / 2, 350); const w = g.measureText(n).width; g.scale(Math.min(1, 330 / w), 1); g.strokeText(n, 0, 0); g.fillText(n, 0, 0); g.restore(); g.restore();
}
