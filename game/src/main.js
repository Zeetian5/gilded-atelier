// main.js — boot, input, loop.
import { newGame, loadScene, clickAt, useHint, tick, setMode, setDifficulty, PANELS } from './world.js';
import { render } from './render.js';
import { MODES, DIFFS, SCENES } from './scenes.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const today = new Date().toISOString().slice(0, 10);
const state = newGame(today);
let last = performance.now();

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * 1280 / r.width, y: (e.clientY - r.top) * 800 / r.height };
}
canvas.addEventListener('pointermove', (e) => {
  const p = toGame(e);
  for (const panel of [PANELS.left, PANELS.right]) {
    if (p.x >= panel.x && p.x <= panel.x + panel.w && p.y >= panel.y && p.y <= panel.y + panel.h) {
      state.focus = { x: (p.x - panel.x) / panel.w, y: (p.y - panel.y) / panel.h };
    }
  }
});
canvas.addEventListener('pointerdown', (e) => {
  const p = toGame(e);
  // side panel buttons
  if (p.x > 982) {
    MODES.forEach((m, i) => {
      const bx = 996 + (i % 2) * 132, by = 256 + ((i / 2) | 0) * 36;
      if (p.x >= bx && p.x <= bx + 124 && p.y >= by && p.y <= by + 29) setMode(state, m.id);
    });
    DIFFS.forEach((d, i) => {
      const bx = 996 + i * 88;
      if (p.x >= bx && p.x <= bx + 80 && p.y >= 332 && p.y <= 359) setDifficulty(state, d.id);
    });
    if (p.x >= 996 && p.x <= 1120 && p.y >= 368 && p.y <= 400) { if (useHint(state, performance.now())) sfx.hint(); }
    if (p.x >= 1128 && p.x <= 1252 && p.y >= 368 && p.y <= 400) state.loupe = !state.loupe;
    SCENES.forEach((s, i) => {
      const ax = 992 + (i % 6) * 44, ay = 434 + ((i / 6) | 0) * 36;
      if (p.x >= ax && p.x <= ax + 40 && p.y >= ay && p.y <= ay + 30) loadScene(state, i);
    });
    return;
  }
  const before = state.mode;
  const r = clickAt(state, p.x, p.y, performance.now());
  if (r === 'found') sfx.found(state.combo);
  if (r === 'wrong') sfx.wrong();
  if (before === 'play' && state.mode === 'win') sfx.win();
  if (before === 'play' && state.mode === 'lose') sfx.lose();
});
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') { if (useHint(state, performance.now())) sfx.hint(); }
  if (k === 'z') state.loupe = !state.loupe;
  if (k === 'n' || k === 'enter') loadScene(state, state.sceneIdx + 1);
  if (k === 'r') loadScene(state, state.sceneIdx);
  if (k >= '1' && k <= '9') loadScene(state, Number(k) - 1);
});
function loop(now) {
  tick(state, Math.min(0.1, (now - last) / 1000)); last = now;
  render(c, state, now);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
