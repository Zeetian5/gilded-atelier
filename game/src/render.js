// render.js — gallery wall, two gilded frames (ORIGINAL vs FORGERY),
// twin loupes, dense side panel with album + medals.
import { SCENES, MODES, DIFFS, MEDALS } from './scenes.js';
import { PANELS, forgedElement, modeOf, diffOf } from './world.js';
import { drawElement, rr, grad, shade } from './art.js';
import { rng } from './random.js';

function text(c, str, x, y, size, color, align = 'left', weight = 800) {
  c.fillStyle = color; c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
function chip(c, x, y, w, h, label, active, fill = '#7c3f21') {
  c.fillStyle = active ? '#e9c46a' : fill; rr(c, x, y, w, h, h / 2); c.fill();
  c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 1.2; c.stroke();
  text(c, label, x + w / 2, y + h / 2 + 1, 12.5, active ? '#4a2410' : '#ffe9c9', 'center');
}

export function drawPainting(c, state, panel, side) {
  const { x, y, w, h } = panel, scene = state.scene;
  c.save(); rr(c, x, y, w, h, 4); c.clip();
  const sky = c.createLinearGradient(x, y, x, y + h);
  sky.addColorStop(0, scene.sky[0]); sky.addColorStop(0.55, scene.sky[1]); sky.addColorStop(1, scene.sky[2]);
  c.fillStyle = sky; c.fillRect(x, y, w, h);
  // sun with rays
  const sx = x + w * 0.78, sy = y + h * 0.16;
  const glow = c.createRadialGradient(sx, sy, 4, sx, sy, w * 0.42);
  glow.addColorStop(0, 'rgba(255,240,190,0.95)'); glow.addColorStop(0.25, 'rgba(255,214,130,0.45)'); glow.addColorStop(1, 'rgba(255,214,130,0)');
  c.fillStyle = glow; c.fillRect(x, y, w, h * 0.6);
  c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(sx, sy, w * 0.055, 0, 7); c.fill();
  // warm clouds (identical both sides)
  const rc = rng('clouds:' + scene.id);
  for (let i = 0; i < 6; i++) {
    const cxp = x + w * (0.1 + rc() * 0.8), cyp = y + h * (0.07 + rc() * 0.24), cs = 16 + rc() * 26;
    c.fillStyle = 'rgba(255,240,214,0.75)';
    for (const [ox, oy, orr] of [[0,0,1],[-0.8,0.18,0.68],[0.8,0.16,0.72],[0.25,-0.3,0.6]]) {
      c.beginPath(); c.ellipse(cxp + ox * cs, cyp + oy * cs * 0.5, cs * orr, cs * orr * 0.42, 0, 0, 7); c.fill();
    }
    c.fillStyle = 'rgba(255,190,150,0.35)';
    c.beginPath(); c.ellipse(cxp, cyp + cs * 0.28, cs * 1.15, cs * 0.3, 0, 0, 7); c.fill();
  }
  // far mountain ridge
  const rm = rng('mount:' + scene.id);
  c.fillStyle = 'rgba(122,74,99,0.5)';
  c.beginPath(); c.moveTo(x, y + h * 0.5);
  for (let i = 0; i <= 6; i++) c.lineTo(x + (w / 6) * i, y + h * (0.36 + rm() * 0.12));
  c.lineTo(x + w, y + h * 0.56); c.lineTo(x, y + h * 0.56); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,243,214,0.65)';
  const rm2 = rng('mount:' + scene.id);
  for (let i = 0; i <= 6; i++) { const px2 = x + (w / 6) * i, py2 = y + h * (0.36 + rm2() * 0.12); c.beginPath(); c.moveTo(px2 - 9, py2 + 12); c.lineTo(px2, py2); c.lineTo(px2 + 9, py2 + 12); c.closePath(); c.fill(); }
  // distant hills + town silhouette
  const r = rng('bg:' + scene.id);
  c.fillStyle = shade(scene.ground, 1.25);
  c.beginPath(); c.moveTo(x, y + h * 0.52);
  for (let i = 0; i <= 8; i++) c.lineTo(x + (w / 8) * i, y + h * (0.44 + r() * 0.1));
  c.lineTo(x + w, y + h * 0.62); c.lineTo(x, y + h * 0.62); c.closePath(); c.fill();
  c.fillStyle = 'rgba(90,45,40,0.55)';
  for (let i = 0; i < 9; i++) {
    const bx = x + r() * w * 0.94, bh = h * (0.05 + r() * 0.07);
    c.fillRect(bx, y + h * 0.56 - bh, w * 0.055, bh);
    c.beginPath(); c.moveTo(bx - 3, y + h * 0.56 - bh); c.lineTo(bx + w * 0.027, y + h * 0.56 - bh - h * 0.035); c.lineTo(bx + w * 0.055 + 3, y + h * 0.56 - bh); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,233,168,0.9)';
    for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 2; wx++) if (r() < 0.75) c.fillRect(bx + 4 + wx * 10, y + h * 0.56 - bh + 6 + wy * 11, 4.5, 6);
    c.fillStyle = 'rgba(90,45,40,0.55)';
  }
  // ground with path
  c.fillStyle = grad(c, x, y + h * 0.6, h * 0.4, shade(scene.ground, 1.15), shade(scene.ground, 0.7));
  c.fillRect(x, y + h * 0.6, w, h * 0.4);
  c.fillStyle = 'rgba(255,230,180,0.35)';
  c.beginPath(); c.moveTo(x + w * 0.42, y + h); c.lineTo(x + w * 0.5, y + h * 0.62); c.lineTo(x + w * 0.58, y + h * 0.62); c.lineTo(x + w * 0.72, y + h); c.closePath(); c.fill();
  // ground texture: cobble path stones, grass tufts, flower drifts
  const rg = rng('ground:' + scene.id);
  c.fillStyle = 'rgba(255,236,200,0.4)';
  for (let i = 0; i < 26; i++) {
    const t = rg(), gx2 = x + w * (0.44 + t * 0.24) + (rg() - 0.5) * w * 0.1, gy2 = y + h * (0.64 + t * 0.34);
    c.beginPath(); c.ellipse(gx2, gy2, 5 + t * 9, 2.5 + t * 4, 0, 0, 7); c.fill();
  }
  c.strokeStyle = 'rgba(70,110,50,0.65)'; c.lineWidth = 1.8;
  for (let i = 0; i < 40; i++) {
    const gx2 = x + rg() * w, gy2 = y + h * (0.63 + rg() * 0.35);
    c.beginPath(); c.moveTo(gx2, gy2); c.quadraticCurveTo(gx2 - 3, gy2 - 8, gx2 - 6, gy2 - 11);
    c.moveTo(gx2, gy2); c.quadraticCurveTo(gx2 + 1, gy2 - 9, gx2 + 2, gy2 - 13);
    c.moveTo(gx2, gy2); c.quadraticCurveTo(gx2 + 4, gy2 - 7, gx2 + 7, gy2 - 10); c.stroke();
  }
  const driftCols = ['#ef476f', '#ffd166', '#fff3d6', '#f4a261'];
  for (let i = 0; i < 46; i++) {
    c.fillStyle = driftCols[(rg() * driftCols.length) | 0];
    c.beginPath(); c.arc(x + rg() * w, y + h * (0.64 + rg() * 0.34), 2 + rg() * 2.4, 0, 7); c.fill();
  }
  if (scene.water) {
    const wg = c.createLinearGradient(x, y + h * 0.82, x, y + h);
    wg.addColorStop(0, 'rgba(56,97,140,0.55)'); wg.addColorStop(1, 'rgba(24,48,84,0.8)');
    c.fillStyle = wg; c.fillRect(x, y + h * 0.82, w, h * 0.18);
    const rw = rng('water:' + scene.id);
    for (let i = 0; i < 34; i++) {
      c.fillStyle = `rgba(255,${200 + (rw() * 40) | 0},140,${0.25 + rw() * 0.4})`;
      const wy = y + h * (0.84 + rw() * 0.14);
      c.fillRect(x + rw() * w * 0.9, wy, 12 + rw() * 34, 2.2);
    }
    c.fillStyle = 'rgba(255,240,190,0.5)';
    c.beginPath(); c.ellipse(x + w * 0.78, y + h * 0.9, w * 0.07, h * 0.012, 0, 0, 7); c.fill();
  }
  // painterly dabs + birds + clouds (identical both sides)
  const r2 = rng('dabs:' + scene.id);
  for (let i = 0; i < 130; i++) {
    c.fillStyle = `rgba(255,${200 + (r2() * 55) | 0},${140 + (r2() * 80) | 0},${0.10 + r2() * 0.16})`;
    c.beginPath(); c.ellipse(x + r2() * w, y + r2() * h, 6 + r2() * 16, 2.5 + r2() * 4, r2() * 0.6 - 0.3, 0, 7); c.fill();
  }
  c.strokeStyle = 'rgba(70,35,30,0.75)'; c.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const bx = x + w * (0.08 + r2() * 0.8), by = y + h * (0.06 + r2() * 0.2), bs = 5 + r2() * 6;
    c.beginPath(); c.arc(bx - bs, by, bs, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    c.beginPath(); c.arc(bx + bs, by, bs, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  }
  // bunting + string lights across the top (identical in the forgery)
  const bunt = ['#d1495b', '#e9c46a', '#2a9d8f', '#38618c', '#f4a261'];
  for (let row = 0; row < 2; row++) {
    c.strokeStyle = 'rgba(90,45,30,0.6)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, y + h * (0.03 + row * 0.07));
    c.quadraticCurveTo(x + w / 2, y + h * (0.10 + row * 0.07), x + w, y + h * (0.03 + row * 0.07)); c.stroke();
    for (let i = 0; i < 11; i++) {
      const t = (i + 0.5) / 11, bx = x + w * t;
      const by = y + h * (0.03 + row * 0.07) + Math.sin(t * Math.PI) * h * 0.035;
      c.fillStyle = bunt[(i + row * 2) % bunt.length];
      c.beginPath(); c.moveTo(bx - 9, by); c.lineTo(bx + 9, by); c.lineTo(bx, by + 17); c.closePath(); c.fill();
    }
  }
  // filler bushes, crates, flower drifts
  const rf = rng('fill:' + scene.id);
  for (let i = 0; i < 18; i++) {
    const fx = x + w * (0.05 + (i % 9) * 0.112) + (rf()-0.5)*12, fy = y + h * (0.64 + Math.floor(i/9) * 0.27) + (rf()-0.5)*10;
    const ftype = rf();
    if (ftype < 0.42) {
      c.fillStyle = shade('#5e8c31', 0.8 + rf() * 0.5);
      c.beginPath(); c.arc(fx, fy, 9 + rf() * 13, 0, 7); c.arc(fx + 14, fy + 3, 8 + rf() * 10, 0, 7); c.fill();
      c.fillStyle = bunt[(rf() * bunt.length) | 0];
      for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(fx + (rf() - 0.5) * 26, fy + (rf() - 0.5) * 14, 3.2, 0, 7); c.fill(); }
    } else if (ftype < 0.62) {
      // barrel with hoops + apples
      c.fillStyle = grad(c, fx - 12, fy - 14, 30, '#a9743f', '#7a4a2b');
      c.beginPath(); c.ellipse(fx, fy, 13, 16, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(62,32,18,0.7)'; c.lineWidth = 2;
      for (const hy of [-9, 0, 9]) { c.beginPath(); c.ellipse(fx, fy + hy, 12.5, 4.5, 0, 0.15, Math.PI - 0.15); c.stroke(); }
      c.fillStyle = bunt[(rf() * bunt.length) | 0];
      for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(fx - 7 + k * 7, fy - 15, 4.2, 0, 7); c.fill(); }
    } else if (ftype < 0.8) {
      // terracotta pot with blooms
      c.fillStyle = '#b56545';
      c.beginPath(); c.moveTo(fx - 11, fy - 6); c.lineTo(fx + 11, fy - 6); c.lineTo(fx + 7, fy + 13); c.lineTo(fx - 7, fy + 13); c.closePath(); c.fill();
      c.fillRect(fx - 12, fy - 11, 24, 6);
      c.fillStyle = '#5e8c31'; c.beginPath(); c.arc(fx, fy - 16, 10, 0, 7); c.fill();
      c.fillStyle = bunt[(rf() * bunt.length) | 0];
      for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(fx + (rf() - 0.5) * 18, fy - 16 + (rf() - 0.5) * 12, 3.4, 0, 7); c.fill(); }
    } else {
      c.fillStyle = '#9a6b3f'; c.fillRect(fx - 11, fy - 9, 22, 18);
      c.strokeStyle = 'rgba(62,32,18,0.6)'; c.lineWidth = 1.4; c.strokeRect(fx - 11, fy - 9, 22, 18);
      c.beginPath(); c.moveTo(fx - 11, fy - 9); c.lineTo(fx + 11, fy + 9); c.moveTo(fx + 11, fy - 9); c.lineTo(fx - 11, fy + 9); c.stroke();
    }
  }
  // elements back-to-front
  const unit = w * 0.13;
  const els = [...state.elements].sort((a, b) => a.y - b.y);
  for (const el of els) {
    const draw = side === 'right' ? forgedElement(state, el) : el;
    drawElement(c, draw, x + el.x * w, y + el.y * h, unit);
  }
  // foreground corner vines with leaves + blooms (identical both sides)
  const rv = rng('vine:' + scene.id);
  for (const [vx, vy, dx, dy] of [[x + 4, y + 4, 1, 1], [x + w - 4, y + 4, -1, 1], [x + 4, y + h - 4, 1, -1], [x + w - 4, y + h - 4, -1, -1]]) {
    c.strokeStyle = 'rgba(62,96,44,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(vx, vy);
    c.quadraticCurveTo(vx + dx * 46, vy + dy * 14, vx + dx * 74, vy + dy * 44); c.stroke();
    c.beginPath(); c.moveTo(vx, vy);
    c.quadraticCurveTo(vx + dx * 14, vy + dy * 48, vx + dx * 42, vy + dy * 78); c.stroke();
    for (let i = 0; i < 9; i++) {
      const t = 0.15 + rv() * 0.85;
      const lx = vx + dx * (10 + t * 62), ly = vy + dy * (6 + t * 40) + (rv() - 0.5) * 16;
      c.fillStyle = shade('#5e8c31', 0.85 + rv() * 0.55);
      c.beginPath(); c.ellipse(lx, ly, 8 + rv() * 5, 4.5 + rv() * 3, dx * (0.5 + rv()), 0, 7); c.fill();
      if (rv() < 0.4) { c.fillStyle = bunt[(rv() * bunt.length) | 0]; c.beginPath(); c.arc(lx, ly, 3.6, 0, 7); c.fill(); }
    }
  }
  // hanging paper lanterns + gold sparkles (identical both sides)
  const rl = rng('lanterns:' + scene.id);
  c.strokeStyle = 'rgba(90,45,30,0.55)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(x, y + h * 0.20); c.quadraticCurveTo(x + w / 2, y + h * 0.27, x + w, y + h * 0.20); c.stroke();
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7, lx = x + w * t, ly = y + h * 0.20 + Math.sin(t * Math.PI) * h * 0.035 + 10;
    const lc = bunt[(i + 1) % bunt.length];
    c.strokeStyle = 'rgba(90,45,30,0.7)'; c.beginPath(); c.moveTo(lx, ly - 12); c.lineTo(lx, ly - 5); c.stroke();
    const lg = c.createRadialGradient(lx, ly, 1, lx, ly, 15);
    lg.addColorStop(0, 'rgba(255,240,190,0.95)'); lg.addColorStop(0.55, lc); lg.addColorStop(1, shade(lc, 0.75));
    c.fillStyle = lg; c.beginPath(); c.ellipse(lx, ly, 9.5, 11.5, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(90,45,30,0.45)'; c.lineWidth = 1;
    for (const ox of [-5, 0, 5]) { c.beginPath(); c.ellipse(lx + ox * 0.6, ly, Math.max(2, 9.5 - Math.abs(ox)), 11.5, 0, -1.2, 1.2); c.stroke(); }
    c.fillStyle = '#6b4226'; c.fillRect(lx - 4, ly - 13, 8, 3); c.fillRect(lx - 4, ly + 10, 8, 3);
  }
  c.fillStyle = 'rgba(255,233,168,0.8)';
  for (let i = 0; i < 26; i++) {
    const px3 = x + rl() * w, py3 = y + rl() * h * 0.75, pr = 1 + rl() * 1.8;
    c.beginPath(); c.moveTo(px3, py3 - pr * 2.2); c.lineTo(px3 + pr, py3); c.lineTo(px3, py3 + pr * 2.2); c.lineTo(px3 - pr, py3); c.closePath(); c.fill();
  }
  // vignette
  const vg = c.createRadialGradient(x + w/2, y + h/2, w * 0.32, x + w/2, y + h/2, w * 0.78);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(50,20,5,0.30)');
  c.fillStyle = vg; c.fillRect(x, y, w, h);
  c.restore();
}

function frame(c, panel, label, sub) {
  const { x, y, w, h } = panel;
  c.fillStyle = 'rgba(0,0,0,0.45)'; rr(c, x - 14, y - 8, w + 28, h + 34, 10); c.fill();
  const g = c.createLinearGradient(x - 18, y - 18, x + w + 18, y + h + 18);
  g.addColorStop(0, '#f6d365'); g.addColorStop(0.35, '#b8860b'); g.addColorStop(0.55, '#ffe9a8'); g.addColorStop(0.8, '#9a6b1f'); g.addColorStop(1, '#e9c46a');
  c.fillStyle = g; rr(c, x - 18, y - 18, w + 36, h + 36, 10); c.fill();
  c.strokeStyle = '#6b4a12'; c.lineWidth = 2; c.stroke();
  c.fillStyle = '#5a3a1a'; rr(c, x - 7, y - 7, w + 14, h + 14, 6); c.fill();
  c.strokeStyle = 'rgba(255,233,168,0.85)'; c.lineWidth = 1.6; rr(c, x - 13, y - 13, w + 26, h + 26, 8); c.stroke();
  c.strokeStyle = 'rgba(107,74,18,0.9)'; rr(c, x - 4, y - 4, w + 8, h + 8, 5); c.stroke();
  // gold bead trim along the inner frame
  c.fillStyle = '#ffe9a8';
  for (let bx = x - 10; bx <= x + w + 10; bx += 16) {
    c.beginPath(); c.arc(bx, y - 10, 2.1, 0, 7); c.fill();
    c.beginPath(); c.arc(bx, y + h + 10, 2.1, 0, 7); c.fill();
  }
  for (let by = y - 10; by <= y + h + 10; by += 16) {
    c.beginPath(); c.arc(x - 10, by, 2.1, 0, 7); c.fill();
    c.beginPath(); c.arc(x + w + 10, by, 2.1, 0, 7); c.fill();
  }
  // easel legs
  c.strokeStyle = '#4a2c14'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 40, y + h + 16); c.lineTo(x + 22, y + h + 58); c.stroke();
  c.beginPath(); c.moveTo(x + w - 40, y + h + 16); c.lineTo(x + w - 22, y + h + 58); c.stroke();
  // corner rosettes
  c.fillStyle = '#8a5f14';
  for (const [cx, cy] of [[x-18,y-18],[x+w+18,y-18],[x-18,y+h+18],[x+w+18,y+h+18]]) {
    c.beginPath(); c.arc(cx, cy, 9, 0, 7); c.fill();
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(cx, cy, 3.5, 0, 7); c.fill(); c.fillStyle = '#8a5f14';
  }
  // plaque
  c.fillStyle = '#3e2410'; rr(c, x + w/2 - 92, y + h + 22, 184, 26, 6); c.fill();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 1.4; c.stroke();
  text(c, label, x + w/2, y + h + 36, 15, '#ffe9a8', 'center');
  c.fillStyle = '#e9c46a';
  for (const sx2 of [x + w/2 - 84, x + w/2 + 84]) { c.beginPath(); c.arc(sx2, y + h + 35, 2.6, 0, 7); c.fill(); }
  text(c, sub, x + w/2, y - 32, 13, '#ffd9a0', 'center', 700);
}

function marks(c, state, panel, now) {
  for (const d of state.diffs) {
    const px = panel.x + d.x * panel.w, py = panel.y + d.y * panel.h;
    if (state.found.has(d.id)) {
      const age = state.foundAt && state.foundAt[d.id] ? Math.max(0, Math.min(1, (now - state.foundAt[d.id]) / 380)) : 1;
      const pop = 27 * (0.4 + 0.6 * (1 - Math.pow(1 - age, 3))) + (age < 1 ? Math.sin(age * Math.PI) * 7 : 0);
      c.strokeStyle = '#ffd166'; c.lineWidth = 5;
      c.beginPath(); c.arc(px, py, pop, 0, 7); c.stroke();
      if (age < 1) { c.strokeStyle = `rgba(255,209,102,${0.55 * (1 - age)})`; c.lineWidth = 3; c.beginPath(); c.arc(px, py, pop + age * 26, 0, 7); c.stroke(); }
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(px, py, 31, 0, 7); c.stroke();
      c.fillStyle = '#2a9d3f'; c.beginPath(); c.arc(px + 22, py - 22, 12, 0, 7); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(px + 16, py - 22); c.lineTo(px + 20.5, py - 17); c.lineTo(px + 28, py - 28); c.stroke();
    } else if (state.hintId === d.id) {
      const pulse = 34 + Math.sin(now / 160) * 9;
      c.strokeStyle = '#ff5d8f'; c.lineWidth = 4; c.setLineDash([8, 6]);
      c.beginPath(); c.arc(px, py, pulse, 0, 7); c.stroke(); c.setLineDash([]);
    }
  }
}

function loupe(c, state, panel, side) {
  if (!state.loupe) return;
  const fx = panel.x + state.focus.x * panel.w, fy = panel.y + state.focus.y * panel.h;
  const R = 62, zoom = 2.2;
  c.save();
  c.beginPath(); c.arc(fx, fy, R, 0, 7); c.clip();
  c.translate(fx, fy); c.scale(zoom, zoom); c.translate(-fx, -fy);
  drawPainting(c, state, panel, side);
  c.restore();
  c.strokeStyle = '#3e2410'; c.lineWidth = 7; c.beginPath(); c.arc(fx, fy, R + 3, 0, 7); c.stroke();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 3; c.beginPath(); c.arc(fx, fy, R + 6, 0, 7); c.stroke();
  c.strokeStyle = '#6b4226'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(fx + R * 0.72, fy + R * 0.72); c.lineTo(fx + R * 1.18, fy + R * 1.18); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.20)';
  c.beginPath(); c.ellipse(fx - R * 0.35, fy - R * 0.45, R * 0.34, R * 0.16, -0.7, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,233,168,0.9)'; c.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12, r1 = R + 8, r2 = R + (i % 6 === 0 ? 14 : 11);
    c.beginPath(); c.moveTo(fx + Math.cos(a) * r1, fy + Math.sin(a) * r1);
    c.lineTo(fx + Math.cos(a) * r2, fy + Math.sin(a) * r2); c.stroke();
  }
  c.fillStyle = 'rgba(43,20,8,0.85)'; rr(c, fx - 34, fy - R - 30, 68, 19, 9); c.fill();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 1.2; c.stroke();
  text(c, '2.2× LOUPE', fx, fy - R - 20, 10.5, '#ffe9a8', 'center');
}

export function render(c, state, now = 0) {
  // gallery wall
  const wall = c.createLinearGradient(0, 0, 0, 800);
  wall.addColorStop(0, '#5a2e1e'); wall.addColorStop(0.6, '#6e3b24'); wall.addColorStop(1, '#47220f');
  c.fillStyle = wall; c.fillRect(0, 0, 1280, 800);
  const r = rng('wall');
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(255,190,120,${0.03 + r() * 0.05})`;
    c.beginPath(); c.ellipse(r() * 1280, r() * 800, 30 + r() * 70, 8 + r() * 18, 0, 0, 7); c.fill();
  }
  // picture lights glow
  for (const panel of [PANELS.left, PANELS.right]) {
    const g = c.createRadialGradient(panel.x + panel.w/2, 66, 6, panel.x + panel.w/2, 66, 340);
    g.addColorStop(0, 'rgba(255,220,150,0.5)'); g.addColorStop(1, 'rgba(255,220,150,0)');
    c.fillStyle = g; c.fillRect(panel.x - 60, 0, panel.w + 120, 420);
  }
  // banner
  text(c, '✦ GILDED ATELIER ✦', 486, 30, 31, '#ffe9a8', 'center');
  text(c, `Spot the forgeries — 24 paintings · 288 tells · 4 modes · twin loupes`, 486, 56, 14.5, '#f2cf9e', 'center', 700);
  // brushes + palette props bottom-left/right of frames
  drawProps(c);

  frame(c, PANELS.left, 'ORIGINAL', `${state.scene.name} — ${state.scene.artist}`);
  frame(c, PANELS.right, 'FORGERY', 'the copy — 12 tells hide inside');
  drawPainting(c, state, PANELS.left, 'left');
  drawPainting(c, state, PANELS.right, 'right');
  marks(c, state, PANELS.left, now); marks(c, state, PANELS.right, now);
  loupe(c, state, PANELS.left, 'left'); loupe(c, state, PANELS.right, 'right');
  sidePanel(c, state, now);
  if (state.mode === 'win') winOverlay(c, state);
  if (state.mode === 'lose') loseOverlay(c, state);
}

function drawProps(c) {
  // palette + brushes on the floor ledge
  c.fillStyle = '#3a1e0e'; c.fillRect(0, 756, 1280, 44);
  c.fillStyle = '#8a5a33'; c.beginPath(); c.ellipse(120, 778, 74, 20, -0.12, 0, 7); c.fill();
  const paints = ['#d1495b', '#e9c46a', '#2a9d8f', '#38618c', '#f4a261', '#fff3d6'];
  paints.forEach((p, i) => { c.fillStyle = p; c.beginPath(); c.arc(72 + i * 19, 772 + (i % 2) * 9, 7.5, 0, 7); c.fill(); });
  for (let i = 0; i < 4; i++) {
    c.save(); c.translate(840 + i * 26, 782); c.rotate(-0.5 + i * 0.16);
    c.fillStyle = '#a9743f'; c.fillRect(-3, -34, 6, 40);
    c.fillStyle = paints[i]; c.beginPath(); c.moveTo(-4, -34); c.lineTo(0, -48); c.lineTo(4, -34); c.closePath(); c.fill();
    c.restore();
  }
  text(c, 'click either painting · H hint · Z loupe · N next painting', 486, 780, 13.5, '#d9a86c', 'center', 700);
}

function sidePanel(c, state, now) {
  const x = 982, w = 282;
  c.fillStyle = 'rgba(43,20,8,0.92)'; rr(c, x, 14, w, 742, 14); c.fill();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 2; c.stroke();
  const cx = x + w / 2;
  text(c, 'TELLS FOUND', cx, 40, 15, '#f2cf9e', 'center');
  text(c, `${state.found.size} / ${state.diffs.length}`, cx, 82, 52, '#ffe9a8', 'center');
  text(c, `${state.diffs.length - state.found.size} LEFT TO SPOT`, cx, 118, 15, '#ffb36b', 'center');
  // pips
  const n = state.diffs.length;
  for (let i = 0; i < n; i++) {
    const px = cx - (n - 1) * 11 + i * 22;
    c.fillStyle = state.found.has(i) ? '#ffd166' : 'rgba(255,233,168,0.25)';
    c.beginPath(); c.arc(px, 142, 7, 0, 7); c.fill();
    if (state.found.has(i)) { c.fillStyle = '#2a9d3f'; c.beginPath(); c.arc(px, 142, 3, 0, 7); c.fill(); }
  }
  // hearts + timer + score
  const hearts = state.modeId === 'zen' ? '∞' : '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, modeOf(state).hearts - state.hearts));
  text(c, hearts, x + 24, 176, 24, '#ff6b81', 'left');
  const t = Math.max(0, Math.ceil(state.timeLeft));
  text(c, state.modeId === 'zen' ? 'ZEN' : `${(t / 60) | 0}:${String(t % 60).padStart(2, '0')}`, x + w - 24, 176, 26, t < 30 && state.modeId !== 'zen' ? '#ff6b81' : '#ffe9a8', 'right');
  text(c, `SCORE ${state.score.toLocaleString()}`, cx, 208, 19, '#fff3d6', 'center');
  // combo meter
  text(c, `COMBO ×${Math.max(1, state.combo)}`, x + 24, 236, 14, '#f2cf9e', 'left');
  c.fillStyle = 'rgba(255,233,168,0.2)'; rr(c, x + 118, 228, 140, 14, 7); c.fill();
  const fill = Math.min(1, state.combo / 8);
  if (fill > 0) { c.fillStyle = grad(c, x + 118, 228, 14, '#ffd166', '#f77f00'); rr(c, x + 118, 228, 140 * fill, 14, 7); c.fill(); }
  text(c, '🔥', x + w - 16, 236, 16, '#fff', 'right');
  // modes + difficulty
  MODES.forEach((m, i) => chip(c, x + 14 + (i % 2) * 132, 256 + ((i / 2) | 0) * 36, 124, 29, m.name.toUpperCase(), state.modeId === m.id));
  DIFFS.forEach((d, i) => chip(c, x + 14 + i * 88, 332, 80, 27, `${d.name} ${d.count}`, state.diffId === d.id, '#5a3a1a'));
  // hint / loupe buttons
  chip(c, x + 14, 368, 124, 32, `💡 HINT ×${state.hints}`, false, '#8a3b2e');
  chip(c, x + 146, 368, 124, 32, state.loupe ? '🔍 LOUPE ON' : '🔍 LOUPE OFF', state.loupe, '#5a3a1a');
  // album grid 24 paintings, neat 6x4 with mini painted scenes
  text(c, 'THE GALLERY — 24 PAINTINGS · 288 TELLS', cx, 422, 12.5, '#f2cf9e', 'center');
  SCENES.forEach((s, i) => {
    const ax = x + 10 + (i % 6) * 44, ay = 434 + ((i / 6) | 0) * 36;
    const g = c.createLinearGradient(ax, ay, ax, ay + 30);
    g.addColorStop(0, s.sky[0]); g.addColorStop(0.55, s.sky[1]); g.addColorStop(1, s.sky[2]);
    c.fillStyle = g; rr(c, ax, ay, 40, 30, 4); c.fill();
    c.save(); rr(c, ax, ay, 40, 30, 4); c.clip();
    c.fillStyle = 'rgba(255,243,196,0.95)'; c.beginPath(); c.arc(ax + 31, ay + 8, 4, 0, 7); c.fill();
    c.fillStyle = shade(s.ground, 1.2);
    c.beginPath(); c.moveTo(ax, ay + 21); c.quadraticCurveTo(ax + 13, ay + 14, ax + 24, ay + 19);
    c.quadraticCurveTo(ax + 33, ay + 23, ax + 40, ay + 19); c.lineTo(ax + 40, ay + 30); c.lineTo(ax, ay + 30); c.closePath(); c.fill();
    c.fillStyle = s.ground; c.fillRect(ax, ay + 24, 40, 6);
    c.fillStyle = 'rgba(90,45,40,0.9)';
    c.fillRect(ax + 5, ay + 16, 9, 8); c.beginPath(); c.moveTo(ax + 3, ay + 16); c.lineTo(ax + 9.5, ay + 10); c.lineTo(ax + 16, ay + 16); c.closePath(); c.fill();
    c.fillStyle = '#ffe9a8'; c.fillRect(ax + 8, ay + 19, 3, 4);
    c.fillStyle = shade('#5e8c31', 0.95); c.beginPath(); c.arc(ax + 22, ay + 16, 4.5, 0, 7); c.fill();
    c.fillStyle = '#7a4a2b'; c.fillRect(ax + 21.2, ay + 19, 1.6, 5);
    c.fillStyle = s.accent;
    c.beginPath(); c.arc(ax + 33, ay + 21, 2.4, 0, 7); c.fill();
    c.beginPath(); c.arc(ax + 28, ay + 25, 2, 0, 7); c.fill();
    c.restore();
    c.strokeStyle = i === state.sceneIdx ? '#ffd166' : 'rgba(233,196,106,0.55)';
    c.lineWidth = i === state.sceneIdx ? 3 : 1.2; rr(c, ax, ay, 40, 30, 4); c.stroke();
    const stars = state.stars[s.id] || 0;
    if (stars) text(c, '★'.repeat(stars), ax + 20, ay + 26, 8, '#ffd166', 'center');
  });
  // gallery progress toward the full 24
  const done = Object.keys(state.stars).length;
  text(c, `AUTHENTICATED ${done} / 24`, x + 14, 592, 12, '#f2cf9e', 'left');
  text(c, `${done * 12} TELLS`, x + w - 14, 592, 12, '#ffb36b', 'right');
  c.fillStyle = 'rgba(255,233,168,0.18)'; rr(c, x + 14, 602, w - 28, 10, 5); c.fill();
  if (done) { c.fillStyle = grad(c, x + 14, 602, 10, '#ffd166', '#f77f00'); rr(c, x + 14, 602, (w - 28) * done / 24, 10, 5); c.fill(); }
  // medals
  text(c, `MEDALS ${state.medals.size}/12`, cx, 628, 13.5, '#f2cf9e', 'center');
  MEDALS.forEach((m, i) => {
    const mx = x + 34 + (i % 6) * 43, my = 656 + ((i / 6) | 0) * 46;
    const got = state.medals.has(i);
    c.fillStyle = got ? '#e9c46a' : 'rgba(255,233,168,0.16)';
    c.beginPath(); c.arc(mx, my, 15, 0, 7); c.fill();
    c.strokeStyle = got ? '#fff3c4' : 'rgba(255,233,168,0.35)'; c.lineWidth = 1.6; c.stroke();
    text(c, got ? '★' : '·', mx, my + 1, 15, got ? '#7c4a12' : '#caa06a', 'center');
  });
  text(c, `daily seed · ${state.seed}`, cx, 736, 11.5, '#caa06a', 'center', 600);
}

function winOverlay(c, state) {
  c.fillStyle = 'rgba(43,20,8,0.78)'; rr(c, 196, 268, 580, 220, 18); c.fill();
  c.strokeStyle = '#e9c46a'; c.lineWidth = 3; c.stroke();
  text(c, 'FORGERY EXPOSED!', 486, 322, 40, '#ffe9a8', 'center');
  text(c, '★'.repeat(state.lastStars || 1) + '☆'.repeat(3 - (state.lastStars || 1)), 486, 372, 44, '#ffd166', 'center');
  text(c, `${state.scene.name} authenticated · score ${state.score.toLocaleString()}`, 486, 418, 17, '#fff3d6', 'center');
  text(c, 'press N for the next painting', 486, 452, 15, '#f2cf9e', 'center', 700);
}
function loseOverlay(c, state) {
  c.fillStyle = 'rgba(43,20,8,0.82)'; rr(c, 196, 268, 580, 220, 18); c.fill();
  c.strokeStyle = '#d1495b'; c.lineWidth = 3; c.stroke();
  text(c, 'THE FORGER ESCAPES…', 486, 340, 36, '#ffb3ba', 'center');
  text(c, `${state.found.size} of ${state.diffs.length} tells found`, 486, 392, 18, '#fff3d6', 'center');
  text(c, 'press R to retry this painting', 486, 436, 15, '#f2cf9e', 'center', 700);
}
