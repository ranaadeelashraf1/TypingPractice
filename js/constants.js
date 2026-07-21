/* Shared constants used across components */

export const FINGERS = {
  LP: { color: "#E6785C" }, LR: { color: "#E8B95C" }, LM: { color: "#6FE3B3" }, LI: { color: "#5CA8E8" },
  RI: { color: "#B891E8" }, RM: { color: "#E85C9E" }, RR: { color: "#5CE8D0" }, RP: { color: "#E8D65C" },
  TH: { color: "#8792A8" },
};

export const KEY_FINGER = {
  "`": "LP", "1": "LP", "2": "LR", "3": "LM", "4": "LI", "5": "LI",
  "6": "RI", "7": "RI", "8": "RM", "9": "RR", "0": "RP", "-": "RP", "=": "RP",
  q: "LP", w: "LR", e: "LM", r: "LI", t: "LI",
  y: "RI", u: "RI", i: "RM", o: "RR", p: "RP", "[": "RP", "]": "RP",
  a: "LP", s: "LR", d: "LM", f: "LI", g: "LI",
  h: "RI", j: "RI", k: "RM", l: "RR", ";": "RP", "'": "RP",
  z: "LP", x: "LR", c: "LM", v: "LI", b: "LI",
  n: "RI", m: "RI", ",": "RM", ".": "RR", "/": "RP",
  " ": "TH",
};

export const KEYBOARD_ROWS = [
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

export const LEVELS = [
  { id: 1, name: "Home Row", chars: "asdfghjkl;", wpmGoal: 12 },
  { id: 2, name: "Top Row", chars: "asdfghjkl;qwertyuiop", wpmGoal: 16 },
  { id: 3, name: "Bottom Row", chars: "asdfghjkl;qwertyuiopzxcvbnm,.", wpmGoal: 20 },
  { id: 4, name: "Numbers & Symbols", chars: "asdfghjkl;qwertyuiopzxcvbnm,.1234567890-=", wpmGoal: 24 },
  { id: 5, name: "Real Words", chars: null, wpmGoal: 28 },
];

export const WORD_BANK = [
  "the","and","you","that","was","for","are","with","his","they","have","this","from","one","had",
  "word","but","not","what","all","were","when","your","can","said","there","use","each","which","she",
  "how","their","will","other","about","out","many","then","them","these","some","her","would","make",
  "like","him","into","time","has","look","practice","finger","keyboard","speed","type","learn","focus","steady",
];

export const ACC_GOAL = 85;
export const STORAGE_KEY = "typehaath_progress_v1";
