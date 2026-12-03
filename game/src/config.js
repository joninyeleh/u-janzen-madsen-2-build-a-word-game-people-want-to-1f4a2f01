// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** A round lasts this long, in seconds. */
export const ROUND_SECONDS = 90;

/** The board: columns of stacked letter tiles. */
export const BOARD = {
  columns: 7,
  maxHeight: 8,
  x: 48,
  topY: 96,
  tile: 54,
  pitch: 62,
};

/** The word tray under the board: one slot per letter of the word being built. */
export const TRAY = {
  x: 48,
  y: 612,
  slot: 54,
  pitch: 62,
  maxLetters: 8,
};

/** How often a new tile falls, and how much faster it gets as the round goes on. */
export const SPAWN = {
  startInterval: 1.15,
  endInterval: 0.75,
  firstDelay: 0.8,
};

/** Points: each letter is worth 10, the chain pays a bonus per word already linked, and long
 * words pay extra. */
export const SCORE = {
  perLetter: 10,
  chainBonusPerWord: 5,
  longWordAt: 6,
  longWordBonus: 20,
  veryLongAt: 8,
  veryLongBonus: 40,
};

/** Words must be at least this long. */
export const MIN_WORD = 3;

/** How long a feedback message stays on screen, in seconds. */
export const MESSAGE_SECONDS = 2.6;

export const PALETTE = {
  backdrop: '#f6efdc',
  ink: '#2b2620',
  muted: '#7a6f5d',
  board: '#efe4c8',
  boardLine: '#d9c89e',
  tileVowel: '#e8a33d',
  tileConsonant: '#3f7d7a',
  tileText: '#fffaf0',
  traySlot: '#e6d9b8',
  traySlotFull: '#d9c89e',
  panel: '#fffaf0',
  panelEdge: '#d9c89e',
  accent: '#c65b3c',
  good: '#3e7d46',
  bad: '#b3372e',
  chain: '#c65b3c',
  gold: '#e8a33d',
  timeBar: '#3f7d7a',
  timeBarLow: '#b3372e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wordfall-chain.best';
