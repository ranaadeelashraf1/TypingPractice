import { WORD_BANK } from "./constants.js";

function randomChar(charset) {
  return charset[Math.floor(Math.random() * charset.length)];
}

function generatePseudoWords(charset, wordCount = 12) {
  const words = [];
  for (let i = 0; i < wordCount; i++) {
    const len = 2 + Math.floor(Math.random() * 4);
    let w = "";
    for (let j = 0; j < len; j++) w += randomChar(charset);
    words.push(w);
  }
  return words.join(" ");
}

function generateRealWords(wordCount = 16) {
  const words = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)]);
  }
  return words.join(" ");
}

export function generateText(level) {
  return level.chars ? generatePseudoWords(level.chars) : generateRealWords();
}
