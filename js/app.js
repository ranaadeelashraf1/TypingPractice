import { LEVELS, KEY_FINGER, ACC_GOAL } from "./constants.js";
import { loadProgress, saveProgress } from "./storage.js";
import { generateText } from "./textGenerator.js";
import {
  soundCorrect, soundIncorrect, soundSpace,
  soundLevelPass, soundLevelFail, isSoundOn, setSoundOn,
} from "./sound.js";
import { renderHand, highlightHand } from "./hand.js";
import { renderKeyboard, highlightKeyboard } from "./keyboard.js";
import { renderPrompt } from "./promptDisplay.js";
import { renderLevelBar } from "./levelSelector.js";
import { computeStats, renderStats } from "./statsPanel.js";
import { showResult } from "./resultPanel.js";

/* ---------------- DOM references ---------------- */
const el = {
  app: document.getElementById("app"),
  wpmVal: document.getElementById("wpmVal"),
  accVal: document.getElementById("accVal"),
  soundToggle: document.getElementById("soundToggle"),
  levelBar: document.getElementById("levelBar"),
  promptBox: document.getElementById("promptBox"),
  practiceArea: document.getElementById("practiceArea"),
  leftHand: document.getElementById("leftHand"),
  rightHand: document.getElementById("rightHand"),
  keyboard: document.getElementById("keyboard"),
  resultBox: document.getElementById("resultBox"),
  resultTitle: document.getElementById("resultTitle"),
  resWpm: document.getElementById("resWpm"),
  resAcc: document.getElementById("resAcc"),
  resGoal: document.getElementById("resGoal"),
  retryBtn: document.getElementById("retryBtn"),
  nextBtn: document.getElementById("nextBtn"),
};

/* ---------------- App state ---------------- */
let progress = loadProgress();
let levelId = progress.unlocked;
let target = "";
let typedStatus = [];
let idx = 0;
let startTime = null;
let finished = false;
let timerHandle = null;

function currentLevel() {
  return LEVELS.find((l) => l.id === levelId);
}

/* ---------------- Orchestration ---------------- */
function startLevel() {
  const level = currentLevel();
  target = generateText(level);
  typedStatus = [];
  idx = 0;
  startTime = null;
  finished = false;
  clearInterval(timerHandle);

  renderLevelBar(el.levelBar, levelId, progress.unlocked, (id) => {
    levelId = id;
    startLevel();
  });
  renderPrompt(el.promptBox, target, typedStatus, idx, finished);
  renderStats(el.wpmVal, el.accVal, computeStats(typedStatus, idx, startTime));
  renderKeyboard(el.keyboard);
  renderHand(el.leftHand, "left");
  renderHand(el.rightHand, "right");
  updateGuides();

  el.resultBox.classList.add("hidden");
  el.practiceArea.classList.remove("hidden");
}

function updateGuides() {
  const nextChar = idx < target.length ? target[idx] : null;
  const code = nextChar ? KEY_FINGER[nextChar.toLowerCase()] : null;
  highlightKeyboard(el.keyboard, nextChar);
  const leftCode = code && (code.startsWith("L") || code === "TH") ? code : null;
  const rightCode = code && (code.startsWith("R") || code === "TH") ? code : null;
  highlightHand(el.leftHand, leftCode);
  highlightHand(el.rightHand, rightCode);
}

function finishTest() {
  finished = true;
  clearInterval(timerHandle);
  const { wpm, accuracy } = computeStats(typedStatus, idx, startTime);
  const level = currentLevel();

  const newBest = { ...progress.best };
  const prevBest = newBest[level.id]?.wpm || 0;
  if (wpm > prevBest) newBest[level.id] = { wpm, accuracy };
  let newUnlocked = progress.unlocked;
  const pass = wpm >= level.wpmGoal && accuracy >= ACC_GOAL;
  if (pass && level.id === progress.unlocked && level.id < LEVELS.length) {
    newUnlocked = level.id + 1;
  }
  progress = { unlocked: newUnlocked, best: newBest };
  saveProgress(progress);

  showResult(el, level, wpm, accuracy);
  pass ? soundLevelPass() : soundLevelFail();
  renderLevelBar(el.levelBar, levelId, progress.unlocked, (id) => {
    levelId = id;
    startLevel();
  });
}

function handleKeydown(e) {
  if (!el.resultBox.classList.contains("hidden")) return; // showing results, ignore typing

  if (e.key === "Backspace") {
    e.preventDefault();
    if (idx > 0) {
      idx -= 1;
      typedStatus.pop();
    }
    renderPrompt(el.promptBox, target, typedStatus, idx, finished);
    updateGuides();
    renderStats(el.wpmVal, el.accVal, computeStats(typedStatus, idx, startTime));
    return;
  }

  if (e.key.length !== 1) return; // ignore control/arrow/etc keys
  e.preventDefault();

  if (!startTime) {
    startTime = Date.now();
    timerHandle = setInterval(() => {
      renderStats(el.wpmVal, el.accVal, computeStats(typedStatus, idx, startTime));
    }, 250);
  }

  const expected = target[idx];
  const correct = e.key === expected;
  typedStatus.push(correct ? "correct" : "incorrect");

  if (expected === " ") soundSpace();
  else if (correct) soundCorrect();
  else soundIncorrect();

  idx += 1;
  renderPrompt(el.promptBox, target, typedStatus, idx, finished);
  updateGuides();
  renderStats(el.wpmVal, el.accVal, computeStats(typedStatus, idx, startTime));

  if (idx >= target.length) finishTest();
}

/* ---------------- Event wiring ---------------- */
el.app.addEventListener("keydown", handleKeydown);
el.app.addEventListener("click", () => el.app.focus());

el.retryBtn.onclick = () => startLevel();
el.nextBtn.onclick = () => {
  if (levelId < LEVELS.length && levelId < progress.unlocked) levelId += 1;
  startLevel();
};
el.soundToggle.onclick = () => {
  setSoundOn(!isSoundOn());
  el.soundToggle.textContent = isSoundOn() ? "🔊" : "🔇";
  el.soundToggle.classList.toggle("off", !isSoundOn());
};

/* ---------------- Boot ---------------- */
startLevel();
el.app.focus();
