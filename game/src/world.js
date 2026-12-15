// world.js — game state: a painting is a seeded set of painted elements;
// the forgery mutates exactly N of them (recolor / hide / flip / resize /
// extra stripe). Clicking either framed panel marks a tell.
import { SCENES, MODES, DIFFS, MEDALS } from './scenes.js';
import { rng, pick } from './random.js';

export const PANELS = {
  left: { x: 34, y: 118, w: 434, h: 496 },
  right: { x: 520, y: 118, w: 434, h: 496 },
};
export const PALETTE = ['#d1495b', '#38618c', '#e9c46a', '#2a9d8f', '#f4a261', '#9b5de5', '#ef476f', '#118ab2', '#06d6a0', '#bc4749', '#f77f00', '#4361ee'];

function buildElements(scene, seed) {
  const r = rng(seed + ':' + scene.id);
  const els = [];
  // Stratified grid so every zone of the painting is filled.
  const cols = 5, rows = 5;
  for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) {
    const kind = pick(r, scene.kinds);
    els.push({
      id: els.length, kind,
      x: 0.10 + gx * 0.20 + (r() - 0.5) * 0.07,
      y: 0.14 + gy * 0.185 + (r() - 0.5) * 0.06,
      s: 0.75 + r() * 0.7,
      color: pick(r, PALETTE), color2: pick(r, PALETTE),
      flip: r() < 0.5, stripes: 1 + Math.floor(r() * 3),
      seed: Math.floor(r() * 1e9),
    });
  }
  // Foreground heroes, bigger.
  for (let i = 0; i < 4; i++) els.push({
    id: els.length, kind: pick(r, scene.kinds),
    x: 0.14 + i * 0.24 + (r() - 0.5) * 0.05, y: 0.88 + (r() - 0.5) * 0.04,
    s: 1.5 + r() * 0.5, color: pick(r, PALETTE), color2: pick(r, PALETTE),
    flip: r() < 0.5, stripes: 2, seed: Math.floor(r() * 1e9),
  });
  return els;
}

const MUTATIONS = ['recolor', 'hide', 'flip', 'resize', 'stripes', 'recolor2'];
export function newGame(seed = 'daily') {
  const state = {
    seed, sceneIdx: 0, modeId: 'classic', diffId: 'normal',
    score: 0, combo: 0, bestCombo: 0, hints: 3, hintId: null, hintAt: 0,
    stars: {}, medals: new Set(), loupe: true, focus: { x: 0.5, y: 0.45 },
    message: '', shakeAt: 0,
  };
  loadScene(state, 0, seed);
  return state;
}
export function modeOf(state) { return MODES.find(m => m.id === state.modeId); }
export function diffOf(state) { return DIFFS.find(d => d.id === state.diffId); }

export function loadScene(state, idx, seed = state.seed) {
  state.sceneIdx = ((idx % SCENES.length) + SCENES.length) % SCENES.length;
  const scene = SCENES[state.sceneIdx];
  state.scene = scene;
  state.elements = buildElements(scene, seed);
  const r = rng(seed + ':diff:' + scene.id + ':' + state.diffId);
  const count = diffOf(state).count;
  const pool = [...state.elements].sort(() => r() - 0.5);
  const chosen = [];
  for (const el of pool) {
    if (chosen.length >= count) break;
    if (chosen.some(c => Math.hypot(c.x - el.x, c.y - el.y) < 0.16)) continue;
    chosen.push(el);
  }
  for (const el of pool) { if (chosen.length >= count) break; if (!chosen.includes(el)) chosen.push(el); }
  state.diffs = chosen.map((el, i) => ({ id: i, elId: el.id, x: el.x, y: el.y, kind: MUTATIONS[i % MUTATIONS.length] }));
  state.found = new Set(); state.foundAt = {};
  const m = modeOf(state);
  state.hearts = m.hearts; state.timeLeft = m.time; state.mode = 'play';
  state.combo = 0; state.hintId = null; state.wrong = 0; state.hintsUsed = 0;
  return state;
}
export function setMode(state, id) { state.modeId = id; loadScene(state, state.sceneIdx); }
export function setDifficulty(state, id) { state.diffId = id; loadScene(state, state.sceneIdx); }

export function forgedElement(state, el) {
  const d = state.diffs.find(dd => dd.elId === el.id);
  if (!d) return el;
  const f = { ...el };
  if (d.kind === 'recolor') f.color = PALETTE[(PALETTE.indexOf(el.color) + 5) % PALETTE.length];
  if (d.kind === 'recolor2') f.color2 = PALETTE[(PALETTE.indexOf(el.color2) + 7) % PALETTE.length];
  if (d.kind === 'hide') f.hidden = true;
  if (d.kind === 'flip') f.flip = !el.flip;
  if (d.kind === 'resize') f.s = el.s * 1.55;
  if (d.kind === 'stripes') f.stripes = el.stripes + 2;
  return f;
}

export function clickAt(state, px, py, now = 0) {
  if (state.mode !== 'play') return 'idle';
  for (const panel of [PANELS.left, PANELS.right]) {
    if (px < panel.x || px > panel.x + panel.w || py < panel.y || py > panel.y + panel.h) continue;
    const nx = (px - panel.x) / panel.w, ny = (py - panel.y) / panel.h;
    const hit = state.diffs.find(d => !state.found.has(d.id) && Math.hypot(d.x - nx, (d.y - ny) * 1.15) < 0.085);
    if (hit) {
      state.found.add(hit.id); state.foundAt[hit.id] = now;
      state.combo++; state.bestCombo = Math.max(state.bestCombo, state.combo);
      state.score += (100 + state.combo * 15) * modeOf(state).mult;
      if (state.hintId === hit.id) state.hintId = null;
      if (state.found.size >= state.diffs.length) win(state);
      return 'found';
    }
    state.combo = 0; state.wrong++;
    if (state.modeId !== 'zen') state.hearts--;
    state.shakeAt = now;
    if (state.hearts <= 0) state.mode = 'lose';
    return 'wrong';
  }
  return 'outside';
}
function win(state) {
  state.mode = 'win';
  const stars = state.wrong === 0 && state.hintsUsed === 0 ? 3 : state.wrong <= 2 ? 2 : 1;
  state.stars[state.scene.id] = Math.max(state.stars[state.scene.id] || 0, stars);
  state.lastStars = stars;
  state.score += 250 * modeOf(state).mult;
  awardMedals(state);
}
export function awardMedals(state) {
  const m = state.medals;
  if (state.found.size >= 1) m.add(0);
  if (state.bestCombo >= 5) m.add(7);
  if (state.mode === 'win' && state.hintsUsed === 0) m.add(3);
  if (state.mode === 'win' && state.modeId === 'blitz') m.add(4);
  if (state.mode === 'win' && state.modeId === 'zen') m.add(5);
  if (state.mode === 'win' && state.modeId === 'expert') m.add(6);
  const done = Object.keys(state.stars).length;
  if (done >= 12) m.add(8);
  if (done >= 24) { m.add(9); m.add(11); }
  if (Object.values(state.stars).some(s => s === 3)) m.add(10);
  if (state.found.size >= 12) m.add(1);
  if (state.loupe && state.mode === 'win') m.add(2);
  return m;
}
export function useHint(state, now = 0) {
  if (state.mode !== 'play' || state.hints <= 0) return false;
  const open = state.diffs.filter(d => !state.found.has(d.id));
  if (!open.length) return false;
  state.hints--; state.hintsUsed++;
  state.hintId = open[0].id; state.hintAt = now;
  state.score = Math.max(0, state.score - 60);
  return true;
}
export function tick(state, dt) {
  if (state.mode !== 'play' || state.modeId === 'zen') return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) { state.timeLeft = 0; state.mode = 'lose'; }
}
export { MEDALS };
