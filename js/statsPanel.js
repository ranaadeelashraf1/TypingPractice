/** Computes WPM + accuracy from current test state */
export function computeStats(typedStatus, idx, startTime) {
  const elapsed = startTime ? Date.now() - startTime : 0;
  const minutes = Math.max(elapsed / 60000, 1 / 60000);
  const correctCount = typedStatus.filter((t) => t === "correct").length;
  const wpm = idx > 0 ? Math.round(correctCount / 5 / minutes) : 0;
  const accuracy = idx > 0 ? Math.round((correctCount / idx) * 100) : 100;
  return { wpm, accuracy };
}

/** Writes the live WPM / accuracy values into the header stat elements */
export function renderStats(wpmEl, accEl, { wpm, accuracy }) {
  wpmEl.textContent = wpm;
  accEl.textContent = accuracy + "%";
}
