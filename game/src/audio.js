// audio.js — tiny WebAudio chimes, no assets.
let ctx = null;
function ac() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); return ctx; }
function tone(freq, dur = 0.12, type = 'sine', gain = 0.08, when = 0) {
  try {
    const a = ac(), o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, a.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + when + dur);
    o.connect(g).connect(a.destination); o.start(a.currentTime + when); o.stop(a.currentTime + when + dur);
  } catch { /* silent */ }
}
export const sfx = {
  found: (combo = 1) => { tone(660 + combo * 40, 0.14, 'triangle'); tone(990 + combo * 40, 0.18, 'sine', 0.06, 0.06); },
  wrong: () => tone(160, 0.22, 'sawtooth', 0.05),
  hint: () => tone(880, 0.1, 'sine', 0.05),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, i * 0.11)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.25, 'triangle', 0.07, i * 0.14)),
};
