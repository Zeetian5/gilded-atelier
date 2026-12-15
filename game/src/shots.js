// shots.js — staged states for the four screenshots.
import { newGame, loadScene, clickAt, useHint, PANELS } from './world.js';

function findSome(state, n) {
  state.diffs.slice(0, n).forEach((d, i) => {
    const panel = i % 2 ? PANELS.right : PANELS.left;
    clickAt(state, panel.x + d.x * panel.w, panel.y + d.y * panel.h, i * 100);
  });
}
export function shotState(name) {
  const state = newGame('2026-12-15');
  if (name === 'cover') {
    loadScene(state, 0);
    state.stars = { harbor: 3, market: 2, garden: 3, still: 2, village: 3, canal: 2, orchard: 3, bakery: 2, meadow: 3, port: 2, tea: 3, festival: 2 };
    state.medals = new Set([0, 1, 2, 7, 10]);
    findSome(state, 5);
    const open = state.diffs.filter(d => !state.found.has(d.id)).sort((a,b)=>Math.hypot(a.x-0.5,a.y-0.45)-Math.hypot(b.x-0.5,b.y-0.45))[0];
    state.focus = { x: open.x, y: open.y };
    state.timeLeft = 132;
  } else if (name === 'market') {
    loadScene(state, 1);
    state.stars = { harbor: 3, market: 2, garden: 3, orchard: 2, bakery: 3 };
    state.medals = new Set([0, 1, 2, 4, 7]);
    findSome(state, 7);
    const open = state.diffs.filter(d => !state.found.has(d.id))
      .sort((a, b) => Math.hypot(a.x - 0.5, a.y - 0.45) - Math.hypot(b.x - 0.5, b.y - 0.45))[0];
    state.focus = { x: open.x, y: open.y };
    state.timeLeft = 96;
  } else if (name === 'canal') {
    loadScene(state, 5);
    state.modeId = 'blitz'; loadScene(state, 5);
    state.stars = { harbor: 3, market: 3, garden: 2, still: 2, village: 3, canal: 2, meadow: 3 };
    state.medals = new Set([0, 1, 2, 3, 4, 7, 10]);
    findSome(state, 4);
    useHint(state, 1000);
    const hinted = state.diffs.find(d => d.id === state.hintId);
    state.focus = { x: Math.min(0.82, hinted.x + 0.34), y: Math.max(0.2, hinted.y - 0.3) };
    state.timeLeft = 54;
  } else if (name === 'win') {
    loadScene(state, 23);
    state.stars = { harbor: 3, market: 3, garden: 2, still: 3, village: 2, canal: 3, orchard: 2, bakery: 3, meadow: 2, port: 3, tea: 2, festival: 3, vineyard: 2, bookshop: 3, spice: 2, carousel: 3, lighthouse: 2, autumn: 3, bazaar: 2, sunflower: 3, mill: 2, harvest: 3, observatory: 2 };
    findSome(state, state.diffs.length);
    state.loupe = false;
  }
  return state;
}
