/** Renders the target practice text into promptBox, coloring each char by its typed status */
export function renderPrompt(promptBox, target, typedStatus, idx, finished) {
  promptBox.innerHTML = "";
  target.split("").forEach((ch, i) => {
    const span = document.createElement("span");
    span.className = "ch";
    if (i < typedStatus.length) span.classList.add(typedStatus[i]); // "correct" | "incorrect"
    if (i === idx && !finished) span.classList.add("cursor");
    span.textContent = ch === " " ? "\u00A0" : ch;
    promptBox.appendChild(span);
  });
}
