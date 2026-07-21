import { FINGERS } from "./constants.js";

const SVG_NS = "http://www.w3.org/2000/svg";

/** Draws a stylised hand (palm + 4 fingers + thumb) into the given <svg> element */
export function renderHand(svgEl, side) {
  const order = ["LP", "LR", "LM", "LI"];
  const codes = side === "right" ? order.map((c) => "R" + c.slice(1)) : order;
  const fingerX = [30, 60, 90, 120];
  const fingerLen = [55, 68, 74, 66];
  svgEl.innerHTML = "";

  const palm = document.createElementNS(SVG_NS, "rect");
  palm.setAttribute("x", 15);
  palm.setAttribute("y", 70);
  palm.setAttribute("width", 120);
  palm.setAttribute("height", 50);
  palm.setAttribute("rx", 22);
  palm.setAttribute("fill", "#232C3D");
  palm.setAttribute("stroke", "#2E3949");
  svgEl.appendChild(palm);

  const thumb = document.createElementNS(SVG_NS, "rect");
  thumb.setAttribute("x", 118);
  thumb.setAttribute("y", 88);
  thumb.setAttribute("width", 46);
  thumb.setAttribute("height", 22);
  thumb.setAttribute("rx", 11);
  thumb.setAttribute("transform", "rotate(30 130 95)");
  thumb.setAttribute("fill", "#2A3244");
  thumb.setAttribute("opacity", 0.55);
  thumb.setAttribute("data-code", "TH");
  thumb.style.transition = "fill .12s, opacity .12s";
  svgEl.appendChild(thumb);

  codes.forEach((code, i) => {
    const x = fingerX[i];
    const len = fingerLen[i];
    const r = document.createElementNS(SVG_NS, "rect");
    r.setAttribute("x", x);
    r.setAttribute("y", 70 - len);
    r.setAttribute("width", 20);
    r.setAttribute("height", len + 8);
    r.setAttribute("rx", 10);
    r.setAttribute("fill", "#2A3244");
    r.setAttribute("opacity", 0.55);
    r.setAttribute("data-code", code);
    r.style.transition = "fill .12s, opacity .12s, transform .12s";
    r.style.transformOrigin = `${x + 10}px 70px`;
    svgEl.appendChild(r);
  });
}

/** Highlights whichever finger (by code, e.g. "LI" or "TH") should move next */
export function highlightHand(svgEl, activeCode) {
  svgEl.querySelectorAll("[data-code]").forEach((el) => {
    const code = el.getAttribute("data-code");
    const active = code === activeCode;
    el.setAttribute("fill", active ? FINGERS[code].color : "#2A3244");
    el.setAttribute("opacity", active ? 1 : 0.55);
    el.style.transform = active && code !== "TH" ? "translateY(-4px)" : "translateY(0)";
  });
}
