TypeHaath — Keyboard Speed Trainer
====================================

Kaise chalayein (How to run):
Is project ke components alag-alag files mein hain (js/ folder) aur ES Modules
(import/export) use karte hain. Modern browsers security ki wajah se modules ko
seedha file:// se khulne nahi dete, isliye ek chhota local server chalana padega
(ye sirf 1 command hai, koi install nahi chahiye agar Python already hai):

1. Is folder ko unzip karein aur terminal/cmd mein isi folder mein aa jayein.
2. Ye command chalayein:
      python -m http.server 8000
   (agar "python" na chale to "python3 -m http.server 8000" try karein)
3. Browser mein kholein: http://localhost:8000
4. Bas — server band karne ke liye terminal mein Ctrl+C dabayein.

Alternative: VS Code use karte hain to "Live Server" extension install karke
index.html par right-click -> "Open with Live Server" karein, koi terminal
command nahi chahiye.

Features:
- Color-coded finger guide: har key ek specific finger ke color mein highlight hoti hai, hands niche wahi finger dikhati hain.
- Live WPM (words per minute) aur Accuracy tracking.
- 5 progressive levels: Home Row -> Top Row -> Bottom Row -> Numbers/Symbols -> Real Words.
- Sound effects: har sahi/galat key press par alag awaz, aur level clear hone par success chime.
  (Top-right speaker icon 🔊 se sound on/off kar sakte hain.)
- Guest mode: koi login nahi, progress usi browser mein (localStorage) save hoti hai.

Project structure (har component apni file mein):

index.html                -> page structure
style.css                 -> design/theme
js/
  constants.js             -> finger colors, key->finger map, keyboard layout, levels, word bank
  storage.js                -> guest progress save/load (localStorage)
  textGenerator.js          -> practice text banata hai (random / real words)
  sound.js                  -> saari sound effects (Web Audio, no files needed)
  hand.js                   -> Hand component (draws + highlights finger-shadow hands)
  keyboard.js                -> Keyboard component (draws + highlights on-screen keys)
  promptDisplay.js           -> practice text ko color kar ke dikhata hai (correct/incorrect/cursor)
  levelSelector.js           -> level buttons row
  statsPanel.js               -> WPM / accuracy calculate + display
  resultPanel.js              -> end-of-test result card
  app.js                      -> sab components ko jodta hai (main entry point)

Customize karna ho (word list, colors, levels) to concerned file directly
edit kar sakte hain — e.g. naye words ke liye js/constants.js mein
WORD_BANK array badal dein.
