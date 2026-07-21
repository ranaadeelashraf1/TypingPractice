/* Sound component — all effects synthesized with Web Audio API, no audio files needed */

let audioCtx = null;
let soundOn = true;

function ctx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function beep({ freq = 600, duration = 0.06, type = "sine", gain = 0.05, glideTo = null }) {
  if (!soundOn) return;
  const ac = ctx();
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, ac.currentTime + duration);
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
  osc.connect(g).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + duration);
}

export function isSoundOn() {
  return soundOn;
}

export function setSoundOn(value) {
  soundOn = value;
  if (soundOn) beep({ freq: 700, duration: 0.05, gain: 0.05 });
}

export function soundCorrect() {
  beep({ freq: 620 + Math.random() * 80, duration: 0.05, type: "square", gain: 0.04 });
}

export function soundIncorrect() {
  beep({ freq: 160, duration: 0.12, type: "sawtooth", gain: 0.06, glideTo: 100 });
}

export function soundSpace() {
  beep({ freq: 300, duration: 0.05, type: "triangle", gain: 0.04 });
}

export function soundLevelPass() {
  [523, 659, 784, 1046].forEach((f, i) =>
    setTimeout(() => beep({ freq: f, duration: 0.16, type: "sine", gain: 0.06 }), i * 90)
  );
}

export function soundLevelFail() {
  [400, 320].forEach((f, i) =>
    setTimeout(() => beep({ freq: f, duration: 0.18, type: "sine", gain: 0.05 }), i * 120)
  );
}
