// sim-test.mjs — bot proof: every tell clickable on both panels, full
// hunts win in all 24 paintings (288 tells), wrong clicks/hints/modes behave.
import { newGame, loadScene, clickAt, useHint, tick, setMode, setDifficulty, PANELS } from './game/src/world.js';
import { SCENES } from './game/src/scenes.js';

let pass = 0, fail = 0;
const check = (name, ok) => { ok ? pass++ : fail++; console.log(`${ok ? 'ok' : 'FAIL'} ${name}`); };

for (let s = 0; s < SCENES.length; s++) {
  const state = newGame('sim-seed');
  loadScene(state, s, 'sim-seed');
  check(`${SCENES[s].id}: 12 tells`, state.diffs.length === 12);
  state.diffs.forEach((d, i) => {
    const panel = i % 2 ? PANELS.right : PANELS.left;
    const r = clickAt(state, panel.x + d.x * panel.w, panel.y + d.y * panel.h, i * 100);
    if (r !== 'found') check(`${SCENES[s].id} tell ${i} clickable`, false);
  });
  check(`${SCENES[s].id}: full hunt wins`, state.mode === 'win' && state.found.size === 12);
}
{
  const state = newGame('sim-seed');
  let wrong = null;
  for (const [nx, ny] of [[0.02, 0.03], [0.98, 0.03], [0.5, 0.03], [0.02, 0.5]]) {
    const hearts = state.hearts;
    if (clickAt(state, PANELS.left.x + nx * PANELS.left.w, PANELS.left.y + ny * PANELS.left.h, 0) === 'wrong') { wrong = hearts - state.hearts; break; }
  }
  check('wrong click costs a heart', wrong === 1);
  const hints = state.hints;
  check('hint pulses a tell', useHint(state, 1000) && state.hints === hints - 1 && state.hintId !== null);
  tick(state, 181);
  check('timeout loses', state.mode === 'lose');
}
{
  const state = newGame('sim-seed');
  setDifficulty(state, 'hard'); check('hard = 15 tells', state.diffs.length === 15);
  setDifficulty(state, 'easy'); check('easy = 10 tells', state.diffs.length === 10);
  setMode(state, 'blitz'); check('blitz 90s', state.timeLeft === 90);
  setMode(state, 'zen'); tick(state, 9999); check('zen no timeout', state.mode === 'play');
  setMode(state, 'expert'); check('expert 2 hearts', state.hearts === 2);
}
check('24 paintings x 12 tells = 288', SCENES.length === 24 && SCENES.length * 12 === 288);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
