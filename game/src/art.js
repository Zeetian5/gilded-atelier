// art.js — painterly warm element drawing. Every element is drawn from
// gradients, outlines and small details so a mutated copy reads clearly.
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function grad(c, x, y, h, a, b) { const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, ((n >> 16) & 255) * f)), g = Math.min(255, Math.max(0, ((n >> 8) & 255) * f)), b = Math.min(255, Math.max(0, (n & 255) * f));
  return `rgb(${r|0},${g|0},${b|0})`;
}
const INK = 'rgba(62,32,18,0.55)';

export function drawElement(c, el, px, py, unit) {
  if (el.hidden) return;
  const s = unit * el.s;
  c.save();
  c.translate(px, py);
  if (el.flip) c.scale(-1, 1);
  c.lineWidth = Math.max(1.4, s * 0.045); c.strokeStyle = INK; c.lineJoin = 'round';
  const A = el.color, B = el.color2;
  // soft ground shadow
  c.fillStyle = 'rgba(60,30,10,0.20)';
  c.beginPath(); c.ellipse(0, s * 0.52, s * 0.52, s * 0.13, 0, 0, 7); c.fill();

  if (el.kind === 'house') {
    c.fillStyle = grad(c, -s/2, -s*0.1, s*0.62, '#fff3d6', '#f2cf9e');
    rr(c, -s*0.42, -s*0.08, s*0.84, s*0.6, s*0.05); c.fill(); c.stroke();
    c.fillStyle = grad(c, 0, -s*0.62, s*0.55, shade(A, 1.15), shade(A, 0.75));
    c.beginPath(); c.moveTo(-s*0.55, -s*0.06); c.lineTo(0, -s*0.62); c.lineTo(s*0.55, -s*0.06); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,240,210,0.7)'; c.beginPath(); c.moveTo(-s*0.4 + i*s*0.12, -s*0.14 - i*s*0.02); c.lineTo(-s*0.05 + i*s*0.12, -s*0.5); c.stroke(); }
    c.fillStyle = B; rr(c, -s*0.11, s*0.14, s*0.22, s*0.38, s*0.08); c.fill(); c.stroke();
    c.fillStyle = '#ffe9a8';
    for (const wx of [-0.3, 0.22]) { rr(c, s*wx, s*0.06, s*0.17, s*0.2, 2); c.fill(); c.stroke(); }
    c.strokeStyle = 'rgba(160,100,60,0.35)'; c.lineWidth = 1.2;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-s*0.42, s*(0.02+i*0.13)); c.lineTo(s*0.42, s*(0.02+i*0.13)); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-s*0.38, -s*0.04, s*0.1, s*0.52);
    c.fillStyle = shade(A, 0.8); c.fillRect(s*0.24, -s*0.58, s*0.13, s*0.3); c.strokeRect(s*0.24, -s*0.58, s*0.13, s*0.3);
    c.fillStyle = 'rgba(255,240,210,0.35)';
    for (let i = 0; i < 3; i++) c.fillRect(s*0.26, -s*(0.52-i*0.09), s*0.09, s*0.03);
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(0, -s*0.3, s*0.085, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = INK; c.beginPath(); c.moveTo(-s*0.085, -s*0.3); c.lineTo(s*0.085, -s*0.3); c.moveTo(0, -s*0.385); c.lineTo(0, -s*0.215); c.stroke();
    for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#fff3d6' : B; c.beginPath(); c.moveTo(s*(-0.2+i*0.08), s*0.1); c.lineTo(s*(-0.12+i*0.08), s*0.1); c.lineTo(s*(-0.14+i*0.08), s*0.2); c.lineTo(s*(-0.18+i*0.08), s*0.2); c.closePath(); c.fill(); }
    c.fillStyle = '#7a4a2b'; c.fillRect(-s*0.36, s*0.28, s*0.2, s*0.07); c.fillRect(s*0.16, s*0.28, s*0.2, s*0.07);
    for (const fx of [-0.32,-0.24,0.2,0.28]) { c.fillStyle = B; c.beginPath(); c.arc(s*fx, s*0.26, s*0.038, 0, 7); c.fill(); }
    c.fillStyle = '#ffd166'; c.beginPath(); c.arc(s*0.07, s*0.33, s*0.028, 0, 7); c.fill();
  } else if (el.kind === 'tree') {
    c.fillStyle = '#7a4a2b';
    c.beginPath(); c.moveTo(-s*0.07, s*0.52); c.quadraticCurveTo(0, s*0.1, -s*0.03, -s*0.12); c.lineTo(s*0.08, -s*0.12); c.quadraticCurveTo(s*0.05, s*0.2, s*0.1, s*0.52); c.closePath(); c.fill(); c.stroke();
    for (const [cx, cy, cr] of [[0,-0.42,0.42],[-0.3,-0.2,0.3],[0.3,-0.2,0.3],[0,-0.12,0.34]]) {
      c.fillStyle = grad(c, cx*s, (cy-cr)*s, cr*2*s, shade(A, 1.25), shade(A, 0.7));
      c.beginPath(); c.arc(cx*s, cy*s, cr*s, 0, 7); c.fill(); c.stroke();
    }
    c.fillStyle = 'rgba(255,255,220,0.35)';
    for (let i = 0; i < 14; i++) { const a = i * 2.7, rad = s * (0.12 + (i % 4) * 0.09); c.beginPath(); c.ellipse(Math.cos(a)*rad, -s*0.3 + Math.sin(a)*rad*0.75, s*0.05, s*0.028, a, 0, 7); c.fill(); }
    c.fillStyle = B;
    for (let i = 0; i < el.stripes + 3; i++) {
      const a = i * 2.4, rad = s * (0.16 + (i % 3) * 0.11);
      c.beginPath(); c.arc(Math.cos(a)*rad, -s*0.3 + Math.sin(a)*rad*0.8, s*0.055, 0, 7); c.fill();
    }
  } else if (el.kind === 'boat') {
    c.fillStyle = grad(c, 0, s*0.05, s*0.45, shade(A, 1.1), shade(A, 0.65));
    c.beginPath(); c.moveTo(-s*0.55, s*0.08); c.lineTo(s*0.55, s*0.08); c.lineTo(s*0.36, s*0.48); c.lineTo(-s*0.36, s*0.48); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,240,210,0.85)'; c.beginPath(); c.moveTo(-s*0.48, s*(0.16+i*0.1)); c.lineTo(s*0.48, s*(0.16+i*0.1)); c.stroke(); }
    c.strokeStyle = '#6b4226'; c.lineWidth = s*0.05;
    c.beginPath(); c.moveTo(0, s*0.08); c.lineTo(0, -s*0.62); c.stroke();
    c.fillStyle = grad(c, 0, -s*0.62, s*0.66, '#fff8e7', shade(B, 1.1));
    c.beginPath(); c.moveTo(s*0.04, -s*0.62); c.quadraticCurveTo(s*0.52, -s*0.3, s*0.04, s*0.02); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = B;
    c.beginPath(); c.moveTo(-s*0.04, -s*0.55); c.quadraticCurveTo(-s*0.4, -s*0.28, -s*0.04, s*0.02); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = A; c.beginPath(); c.moveTo(0, -s*0.62); c.lineTo(s*0.26, -s*0.55); c.lineTo(0, -s*0.47); c.closePath(); c.fill();
    const lg = c.createRadialGradient(s*0.42, -s*0.18, 2, s*0.42, -s*0.18, s*0.3);
    lg.addColorStop(0, 'rgba(255,214,120,0.8)'); lg.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = lg; c.beginPath(); c.arc(s*0.42, -s*0.18, s*0.3, 0, 7); c.fill();
    c.fillStyle = '#ffe9a8'; rr(c, s*0.36, -s*0.26, s*0.12, s*0.16, s*0.03); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,243,214,0.75)'; c.lineWidth = s*0.035;
    for (const wy of [0.56, 0.66]) { c.beginPath(); for (let i = 0; i <= 4; i++) c.arc(s*(-0.4+i*0.2), s*wy, s*0.09, Math.PI*1.05, Math.PI*1.95); c.stroke(); }
    c.fillStyle = B; c.beginPath(); c.arc(-s*0.34, s*0.24, s*0.07, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(-s*0.34, s*0.24, s*0.035, 0, 7); c.fill();
  } else if (el.kind === 'stall') {
    c.fillStyle = '#8a5a33'; c.fillRect(-s*0.46, s*0.12, s*0.92, s*0.4); c.strokeRect(-s*0.46, s*0.12, s*0.92, s*0.4);
    for (const lx of [-0.46, 0.4]) { c.fillStyle = '#6b4226'; c.fillRect(s*lx, -s*0.3, s*0.06, s*0.82); }
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#fff3d6' : A;
      c.beginPath(); c.moveTo(s*(-0.56+i*0.187), -s*0.3); c.lineTo(s*(-0.37+i*0.187), -s*0.3); c.lineTo(s*(-0.42+i*0.187), -s*0.58); c.lineTo(s*(-0.51+i*0.187), -s*0.58); c.closePath(); c.fill(); c.stroke();
    }
    for (let i = 0; i < el.stripes + 4; i++) {
      c.fillStyle = i % 2 ? B : shade(A, 1.2);
      c.beginPath(); c.arc(s*(-0.36 + (i % 5) * 0.18), s*(0.02 - Math.floor(i/5)*0.13), s*0.085, 0, 7); c.fill(); c.stroke();
    }
    c.fillStyle = '#9a6b3f'; c.fillRect(-s*0.62, s*0.3, s*0.24, s*0.22); c.strokeRect(-s*0.62, s*0.3, s*0.24, s*0.22);
    c.beginPath(); c.moveTo(-s*0.62, s*0.3); c.lineTo(-s*0.38, s*0.52); c.moveTo(-s*0.38, s*0.3); c.lineTo(-s*0.62, s*0.52); c.stroke();
    c.fillStyle = '#fff3d6'; rr(c, s*0.3, -s*0.22, s*0.24, s*0.16, s*0.03); c.fill(); c.stroke();
    c.strokeStyle = shade(A, 0.8); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(s*0.35, -s*0.16); c.lineTo(s*0.49, -s*0.16); c.moveTo(s*0.35, -s*0.1); c.lineTo(s*0.45, -s*0.1); c.stroke();
    for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? B : shade(A, 1.2); c.beginPath(); c.arc(s*(-0.56+i*0.07), s*0.26, s*0.045, 0, 7); c.fill(); }
  } else if (el.kind === 'lamp') {
    c.strokeStyle = '#4a3220'; c.lineWidth = s*0.07;
    c.beginPath(); c.moveTo(0, s*0.52); c.lineTo(0, -s*0.34); c.stroke();
    c.beginPath(); c.moveTo(0, -s*0.34); c.quadraticCurveTo(s*0.3, -s*0.44, s*0.34, -s*0.28); c.stroke();
    const glow = c.createRadialGradient(s*0.34, -s*0.14, 2, s*0.34, -s*0.14, s*0.55);
    glow.addColorStop(0, 'rgba(255,214,120,0.85)'); glow.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = glow; c.beginPath(); c.arc(s*0.34, -s*0.14, s*0.55, 0, 7); c.fill();
    c.fillStyle = grad(c, 0, -s*0.3, s*0.34, '#ffe9a8', A);
    rr(c, s*0.2, -s*0.3, s*0.28, s*0.34, s*0.06); c.fill(); c.stroke();
    c.fillStyle = B; c.beginPath(); c.moveTo(s*0.16, -s*0.3); c.lineTo(s*0.34, -s*0.46); c.lineTo(s*0.52, -s*0.3); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = INK; c.beginPath(); c.moveTo(s*(0.27+i*0.08), -s*0.3); c.lineTo(s*(0.27+i*0.08), s*0.04); c.stroke(); }
  } else if (el.kind === 'figure') {
    c.fillStyle = grad(c, 0, -s*0.05, s*0.58, shade(A, 1.15), shade(A, 0.7));
    c.beginPath(); c.moveTo(-s*0.24, s*0.52); c.quadraticCurveTo(-s*0.2, -s*0.02, 0, -s*0.08); c.quadraticCurveTo(s*0.2, -s*0.02, s*0.24, s*0.52); c.closePath(); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,243,214,0.9)'; c.beginPath(); c.moveTo(-s*0.2, s*(0.14+i*0.13)); c.quadraticCurveTo(0, s*(0.2+i*0.13), s*0.2, s*(0.14+i*0.13)); c.stroke(); }
    c.fillStyle = '#f2c094'; c.beginPath(); c.arc(0, -s*0.26, s*0.17, 0, 7); c.fill(); c.stroke();
    c.fillStyle = B;
    c.beginPath(); c.ellipse(0, -s*0.38, s*0.3, s*0.09, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.arc(0, -s*0.4, s*0.16, Math.PI, 0); c.fill(); c.stroke();
    c.strokeStyle = shade(A, 0.8); c.lineWidth = s*0.09; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-s*0.16, s*0.02); c.quadraticCurveTo(-s*0.34, s*0.14, -s*0.3, s*0.32); c.stroke();
    c.beginPath(); c.moveTo(s*0.16, s*0.02); c.quadraticCurveTo(s*0.34, s*0.1, s*0.36, -s*0.08); c.stroke();
    c.fillStyle = '#f2c094'; c.beginPath(); c.arc(s*0.36, -s*0.1, s*0.055, 0, 7); c.fill();
    c.fillStyle = B; rr(c, -s*0.42, s*0.3, s*0.2, s*0.18, s*0.04); c.fill(); c.stroke();
    c.strokeStyle = shade(B, 0.7); c.lineWidth = s*0.03; c.beginPath(); c.arc(-s*0.32, s*0.3, s*0.07, Math.PI, 0); c.stroke();
    c.fillStyle = 'rgba(244,140,140,0.65)';
    c.beginPath(); c.arc(-s*0.11, -s*0.19, s*0.04, 0, 7); c.arc(s*0.11, -s*0.19, s*0.04, 0, 7); c.fill();
    c.fillStyle = '#3e2012';
    c.beginPath(); c.arc(-s*0.06, -s*0.26, s*0.022, 0, 7); c.arc(s*0.06, -s*0.26, s*0.022, 0, 7); c.fill();
    c.strokeStyle = '#3e2012'; c.beginPath(); c.arc(0, -s*0.2, s*0.06, 0.2, Math.PI - 0.2); c.stroke();
  } else if (el.kind === 'flower') {
    c.strokeStyle = '#4e7a2e'; c.lineWidth = s*0.05;
    for (const dx of [-0.2, 0, 0.2]) { c.beginPath(); c.moveTo(s*dx, s*0.52); c.quadraticCurveTo(s*dx*1.4, s*0.1, s*dx, -s*0.18); c.stroke(); }
    c.fillStyle = '#6a9a3f';
    for (const [lx, ly] of [[-0.28,0.3],[0.28,0.36],[-0.1,0.44]]) { c.beginPath(); c.ellipse(s*lx, s*ly, s*0.16, s*0.07, lx, 0, 7); c.fill(); }
    for (const [fx, fy] of [[-0.2,-0.28],[0.02,-0.42],[0.22,-0.26]]) {
      for (let p = 0; p < 6; p++) {
        const a = p * Math.PI / 3;
        c.fillStyle = shade(A, 1 + (p % 2) * 0.18);
        c.beginPath(); c.ellipse(s*fx + Math.cos(a)*s*0.11, s*fy + Math.sin(a)*s*0.11, s*0.1, s*0.065, a, 0, 7); c.fill(); c.stroke();
      }
      c.fillStyle = B; c.beginPath(); c.arc(s*fx, s*fy, s*0.07, 0, 7); c.fill(); c.stroke();
    }
    for (let i = 0; i < el.stripes; i++) { c.fillStyle = B; c.beginPath(); c.arc(s*(-0.3+i*0.3), s*0.52, s*0.05, 0, 7); c.fill(); }
  } else if (el.kind === 'bird') {
    c.fillStyle = grad(c, 0, -s*0.3, s*0.6, shade(A, 1.2), shade(A, 0.75));
    c.beginPath(); c.ellipse(0, 0, s*0.34, s*0.24, -0.25, 0, 7); c.fill(); c.stroke();
    c.fillStyle = B;
    c.beginPath(); c.ellipse(-s*0.05, -s*0.08, s*0.24, s*0.13, -0.5, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,243,214,0.85)'; c.beginPath(); c.moveTo(-s*0.2+i*s*0.1, -s*0.16); c.quadraticCurveTo(-s*0.1+i*s*0.1, 0, s*0.05+i*s*0.08, s*0.06); c.stroke(); }
    c.fillStyle = shade(A, 0.8);
    c.beginPath(); c.moveTo(-s*0.3, s*0.05); c.lineTo(-s*0.62, s*0.3); c.lineTo(-s*0.24, s*0.3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,243,214,0.85)';
    c.beginPath(); c.ellipse(s*0.08, s*0.1, s*0.2, s*0.12, -0.25, 0, 7); c.fill();
    c.strokeStyle = shade(A, 0.85); c.lineWidth = s*0.035; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-s*0.18, s*0.22); c.lineTo(-s*0.18, s*0.36); c.moveTo(-s*0.02, s*0.24); c.lineTo(-s*0.02, s*0.38); c.stroke();
    c.fillStyle = shade(A, 1.15); c.beginPath(); c.arc(s*0.3, -s*0.2, s*0.16, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = B; c.lineWidth = s*0.05;
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(s*(0.22+i*0.05), -s*0.33); c.quadraticCurveTo(s*(0.16+i*0.07), -s*0.5, s*(0.08+i*0.09), -s*0.52); c.stroke(); }
    c.fillStyle = 'rgba(244,140,140,0.7)'; c.beginPath(); c.arc(s*0.36, -s*0.13, s*0.045, 0, 7); c.fill();
    c.fillStyle = '#f4a261'; c.beginPath(); c.moveTo(s*0.44, -s*0.22); c.lineTo(s*0.64, -s*0.16); c.lineTo(s*0.44, -s*0.1); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2b1a10'; c.beginPath(); c.arc(s*0.34, -s*0.24, s*0.032, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(s*0.35, -s*0.25, s*0.013, 0, 7); c.fill();
  } else if (el.kind === 'vase') {
    c.fillStyle = grad(c, -s*0.3, 0, s*0.6, shade(A, 1.25), shade(A, 0.7));
    c.beginPath(); c.moveTo(-s*0.13, -s*0.28); c.quadraticCurveTo(-s*0.36, s*0.05, -s*0.26, s*0.36); c.quadraticCurveTo(0, s*0.56, s*0.26, s*0.36); c.quadraticCurveTo(s*0.36, s*0.05, s*0.13, -s*0.28); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = B; c.fillRect(-s*0.16, -s*0.36, s*0.32, s*0.1); c.strokeRect(-s*0.16, -s*0.36, s*0.32, s*0.1);
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,243,214,0.9)'; c.beginPath(); c.moveTo(-s*0.28, s*(0.05+i*0.14)); c.quadraticCurveTo(0, s*(0.14+i*0.14), s*0.28, s*(0.05+i*0.14)); c.stroke(); }
    c.fillStyle = 'rgba(255,243,214,0.85)';
    for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(s*(-0.2+(i%3)*0.2), s*(0.18+Math.floor(i/3)*0.18), s*0.032, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.ellipse(-s*0.16, s*0.12, s*0.06, s*0.2, 0.25, 0, 7); c.fill();
    for (const [fx, fy] of [[-0.22,-0.52],[0,-0.64],[0.22,-0.52]]) {
      c.strokeStyle = '#4e7a2e'; c.beginPath(); c.moveTo(0, -s*0.3); c.lineTo(s*fx, s*fy); c.stroke();
      c.fillStyle = B; c.beginPath(); c.arc(s*fx, s*fy, s*0.11, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(s*fx, s*fy, s*0.045, 0, 7); c.fill();
    }
  } else if (el.kind === 'fruit') {
    c.fillStyle = '#8a5a33';
    c.beginPath(); c.moveTo(-s*0.5, s*0.18); c.quadraticCurveTo(0, s*0.62, s*0.5, s*0.18); c.closePath(); c.fill(); c.stroke();
    const fruits = [[-0.28,-0.02],[0,-0.14],[0.28,-0.02],[-0.14,0.12],[0.14,0.12]];
    fruits.forEach(([fx, fy], i) => {
      c.fillStyle = grad(c, s*fx, s*(fy-0.16), s*0.34, shade(i % 2 ? B : A, 1.25), shade(i % 2 ? B : A, 0.75));
      c.beginPath(); c.arc(s*fx, s*fy, s*0.17, 0, 7); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(s*fx - s*0.06, s*fy - s*0.06, s*0.045, 0, 7); c.fill();
    });
    for (let i = 0; i < el.stripes; i++) { c.fillStyle = '#6a9a3f'; c.beginPath(); c.ellipse(s*(-0.2+i*0.2), -s*0.3, s*0.11, s*0.05, -0.5+i*0.4, 0, 7); c.fill(); }
  } else if (el.kind === 'book') {
    for (let i = 0; i < 3; i++) {
      c.fillStyle = [A, B, shade(A, 0.75)][i];
      rr(c, -s*0.4 + i*s*0.05, s*(0.34-i*0.24), s*0.8, s*0.22, s*0.03); c.fill(); c.stroke();
      c.fillStyle = '#fff3d6'; c.fillRect(s*0.3 + i*s*0.05, s*(0.38-i*0.24), s*0.08, s*0.14);
    }
    for (let i = 0; i < el.stripes; i++) { c.fillStyle = '#ffe9a8'; c.fillRect(-s*0.3+i*s*0.16, -s*0.1, s*0.07, s*0.14); }
    c.fillStyle = B; c.beginPath(); c.arc(0, -s*0.42, s*0.13, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(0, -s*0.42, s*0.06, 0, 7); c.fill();
  } else if (el.kind === 'kite') {
    c.fillStyle = grad(c, 0, -s*0.6, s*1.0, shade(A, 1.2), shade(A, 0.75));
    c.beginPath(); c.moveTo(0, -s*0.62); c.lineTo(s*0.36, -s*0.1); c.lineTo(0, s*0.42); c.lineTo(-s*0.36, -s*0.1); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = B;
    c.beginPath(); c.moveTo(0, -s*0.62); c.lineTo(s*0.36, -s*0.1); c.lineTo(0, -s*0.1); c.closePath(); c.fill();
    for (let i = 0; i < el.stripes; i++) { c.strokeStyle = 'rgba(255,243,214,0.9)'; c.beginPath(); c.moveTo(-s*0.3+i*s*0.06, s*(-0.02+i*0.12)); c.lineTo(s*0.3-i*s*0.06, s*(-0.02+i*0.12)); c.stroke(); }
    c.strokeStyle = INK; c.beginPath(); c.moveTo(0, s*0.42); c.quadraticCurveTo(s*0.2, s*0.66, -s*0.08, s*0.86); c.stroke();
    for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? B : A; c.beginPath(); c.moveTo(s*(0.08-i*0.06), s*(0.56+i*0.13)); c.lineTo(s*(0.24-i*0.06), s*(0.62+i*0.13)); c.lineTo(s*(0.08-i*0.06), s*(0.68+i*0.13)); c.closePath(); c.fill(); }
  } else if (el.kind === 'cat') {
    // sitting gallery cat: haunches, chest, head, ears, curled tail, collar bell
    c.strokeStyle = shade(A, 0.8); c.lineWidth = s * 0.13; c.lineCap = 'round';
    c.beginPath(); c.arc(s * 0.34, s * 0.34, s * 0.24, -0.4, 2.4); c.stroke();
    c.fillStyle = grad(c, 0, -s * 0.1, s * 0.66, shade(A, 1.18), shade(A, 0.72));
    c.beginPath(); c.ellipse(0, s * 0.22, s * 0.34, s * 0.34, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,243,214,0.9)';
    c.beginPath(); c.ellipse(0, s * 0.3, s * 0.17, s * 0.24, 0, 0, 7); c.fill();
    for (let i = 0; i < el.stripes; i++) {
      c.strokeStyle = shade(B, 0.85); c.lineWidth = s * 0.045;
      c.beginPath(); c.arc(-s * 0.2, s * (0.05 + i * 0.16), s * 0.14, 0.4, 2.2); c.stroke();
      c.beginPath(); c.arc(s * 0.2, s * (0.05 + i * 0.16), s * 0.14, 0.9, 2.7); c.stroke();
    }
    c.fillStyle = grad(c, 0, -s * 0.52, s * 0.44, shade(A, 1.22), shade(A, 0.8));
    c.beginPath(); c.arc(0, -s * 0.3, s * 0.23, 0, 7); c.fill(); c.stroke();
    for (const ex of [-0.16, 0.16]) {
      c.fillStyle = shade(A, 0.9);
      c.beginPath(); c.moveTo(s * (ex - 0.09), -s * 0.44); c.lineTo(s * ex, -s * 0.68); c.lineTo(s * (ex + 0.1), -s * 0.42); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#f4a6b8';
      c.beginPath(); c.moveTo(s * (ex - 0.04), -s * 0.46); c.lineTo(s * ex, -s * 0.59); c.lineTo(s * (ex + 0.05), -s * 0.45); c.closePath(); c.fill();
    }
    c.fillStyle = '#2b1a10';
    c.beginPath(); c.ellipse(-s * 0.09, -s * 0.32, s * 0.028, s * 0.045, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(s * 0.09, -s * 0.32, s * 0.028, s * 0.045, 0, 0, 7); c.fill();
    c.fillStyle = '#e26d8d'; c.beginPath(); c.moveTo(-s * 0.035, -s * 0.24); c.lineTo(s * 0.035, -s * 0.24); c.lineTo(0, -s * 0.19); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(62,32,18,0.7)'; c.lineWidth = 1.3;
    for (const wy of [-0.24, -0.2]) {
      c.beginPath(); c.moveTo(-s * 0.1, s * wy); c.lineTo(-s * 0.3, s * (wy - 0.03)); c.stroke();
      c.beginPath(); c.moveTo(s * 0.1, s * wy); c.lineTo(s * 0.3, s * (wy - 0.03)); c.stroke();
    }
    c.strokeStyle = B; c.lineWidth = s * 0.07;
    c.beginPath(); c.arc(0, -s * 0.12, s * 0.17, 0.35, Math.PI - 0.35); c.stroke();
    c.fillStyle = '#ffd166'; c.beginPath(); c.arc(0, s * 0.03, s * 0.055, 0, 7); c.fill(); c.stroke();
    c.fillStyle = shade(A, 0.85);
    c.beginPath(); c.ellipse(-s * 0.14, s * 0.54, s * 0.13, s * 0.06, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(s * 0.14, s * 0.54, s * 0.13, s * 0.06, 0, 0, 7); c.fill(); c.stroke();
  } else if (el.kind === 'clock') {
    // grandfather clock: case, arched hood, face, pendulum, weights
    c.fillStyle = grad(c, -s * 0.3, 0, s * 1.2, shade(A, 1.05), shade(A, 0.6));
    rr(c, -s * 0.3, -s * 0.34, s * 0.6, s * 0.9, s * 0.05); c.fill(); c.stroke();
    c.beginPath(); c.arc(0, -s * 0.34, s * 0.3, Math.PI, 0); c.fill(); c.stroke();
    c.fillStyle = shade(A, 0.75); c.fillRect(-s * 0.36, s * 0.52, s * 0.72, s * 0.09); c.strokeRect(-s * 0.36, s * 0.52, s * 0.72, s * 0.09);
    c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(0, -s * 0.36, s * 0.21, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = B; c.lineWidth = s * 0.035; c.beginPath(); c.arc(0, -s * 0.36, s * 0.17, 0, 7); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      c.fillStyle = '#6b4226';
      c.beginPath(); c.arc(Math.cos(a) * s * 0.145, -s * 0.36 + Math.sin(a) * s * 0.145, s * 0.016, 0, 7); c.fill();
    }
    c.strokeStyle = '#3e2012'; c.lineWidth = s * 0.04; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -s * 0.36); c.lineTo(s * 0.09, -s * 0.45); c.stroke();
    c.beginPath(); c.moveTo(0, -s * 0.36); c.lineTo(-s * 0.05, -s * 0.24); c.stroke();
    c.fillStyle = B; c.beginPath(); c.arc(0, -s * 0.36, s * 0.03, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,240,200,0.28)'; rr(c, -s * 0.19, -s * 0.08, s * 0.38, s * 0.52, s * 0.04); c.fill(); c.stroke();
    c.strokeStyle = '#e9c46a'; c.lineWidth = s * 0.03;
    c.beginPath(); c.moveTo(0, -s * 0.06); c.lineTo(s * 0.07, s * 0.3); c.stroke();
    c.fillStyle = '#ffd166'; c.beginPath(); c.arc(s * 0.08, s * 0.35, s * 0.085, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < el.stripes; i++) {
      c.fillStyle = shade(B, 0.9);
      rr(c, s * (-0.15 + i * 0.11), s * (0.02 + (i % 2) * 0.1), s * 0.055, s * 0.16, s * 0.02); c.fill();
    }
    c.fillStyle = '#ffd166';
    for (const fx of [-0.24, 0, 0.24]) { c.beginPath(); c.arc(s * fx, -s * (fx === 0 ? 0.7 : 0.58), s * 0.045, 0, 7); c.fill(); }
  }
  c.restore();
}
export { rr, grad, shade };
