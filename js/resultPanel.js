import { ACC_GOAL } from "./constants.js";

/**
 * Fills and shows the result card after a test finishes.
 * @returns {boolean} pass - whether the level goal was met
 */
export function showResult(elRefs, level, wpm, accuracy) {
  const pass = wpm >= level.wpmGoal && accuracy >= ACC_GOAL;

  elRefs.resultBox.classList.remove("hidden");
  elRefs.practiceArea.classList.add("hidden");
  elRefs.resultBox.classList.toggle("pass", pass);
  elRefs.resultBox.classList.toggle("fail", !pass);
  elRefs.resultTitle.textContent = pass ? "Level cleared 🎉" : "Almost there — try again";
  elRefs.resWpm.textContent = wpm;
  elRefs.resAcc.textContent = accuracy + "%";
  elRefs.resGoal.textContent = `Goal: ${level.wpmGoal} WPM · ${ACC_GOAL}% accuracy`;
  elRefs.nextBtn.classList.toggle("hidden", !(pass && level.id < 5));

  return pass;
}

export function hideResult(elRefs) {
  elRefs.resultBox.classList.add("hidden");
  elRefs.practiceArea.classList.remove("hidden");
}
