import { LEVELS } from "./constants.js";

/**
 * Renders the level-select pill buttons.
 * @param {HTMLElement} levelBar - container to render into
 * @param {number} activeLevelId - currently selected level
 * @param {number} unlockedLevelId - highest unlocked level
 * @param {(id:number)=>void} onSelect - called when user picks an unlocked level
 */
export function renderLevelBar(levelBar, activeLevelId, unlockedLevelId, onSelect) {
  levelBar.innerHTML = "";
  LEVELS.forEach((l) => {
    const unlocked = l.id <= unlockedLevelId;
    const btn = document.createElement("button");
    btn.className =
      "levelBtn" + (l.id === activeLevelId ? " active" : "") + (!unlocked ? " locked" : "");
    btn.textContent = `${l.id}. ${l.name}` + (!unlocked ? " 🔒" : "");
    btn.disabled = !unlocked;
    btn.onclick = () => onSelect(l.id);
    levelBar.appendChild(btn);
  });
}
