import { KEYBOARD_ROWS, KEY_FINGER, FINGERS } from "./constants.js";

/** Builds the on-screen keyboard rows + space bar inside the given container */
export function renderKeyboard(container) {
  container.innerHTML = "";
  KEYBOARD_ROWS.forEach((row, ri) => {
    const rowEl = document.createElement("div");
    rowEl.className = "kbRow";
    rowEl.style.marginLeft = ri * 14 + "px";
    row.forEach((k) => {
      const finger = KEY_FINGER[k];
      const color = FINGERS[finger].color;
      const keyEl = document.createElement("div");
      keyEl.className = "key";
      keyEl.dataset.key = k;
      keyEl.dataset.color = color;
      keyEl.style.borderColor = color;
      keyEl.textContent = k;
      rowEl.appendChild(keyEl);
    });
    container.appendChild(rowEl);
  });

  const spaceEl = document.createElement("div");
  spaceEl.className = "spaceKey";
  spaceEl.dataset.key = " ";
  container.appendChild(spaceEl);
}

/** Lights up whichever key should be pressed next */
export function highlightKeyboard(container, nextChar) {
  container.querySelectorAll(".key").forEach((el) => {
    const isNext = !!nextChar && el.dataset.key === nextChar.toLowerCase();
    el.classList.toggle("next", isNext);
    el.style.background = isNext ? el.dataset.color : "#1B2230";
    el.style.color = isNext ? "#12161F" : "#ECEFF5";
  });

  const spaceEl = container.querySelector(".spaceKey");
  const spaceNext = nextChar === " ";
  spaceEl.classList.toggle("next", spaceNext);
  spaceEl.style.background = spaceNext ? FINGERS.TH.color : "#1B2230";
}
