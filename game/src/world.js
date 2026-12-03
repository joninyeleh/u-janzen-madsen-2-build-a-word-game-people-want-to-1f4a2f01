// The game's rules and state, with no drawing and no browser in it: the board of falling
// letter tiles, the word tray, the chain rule, the score, the timer and the round's end.
// step() advances one fixed step and returns what happened as bit flags, so the caller can
// react without the world knowing about screens or sound. Nothing here allocates after
// createWorld returns (the tray and the word list reuse their slots).
import { BOARD, MIN_WORD, ROUND_SECONDS, SCORE, SPAWN, TRAY } from './config.js';
import { CHAIN_LETTER_BOOST, LETTER_WEIGHTS as WEIGHTS, VOWELS, WORD_SET } from './words.js';

export const EVENT_SPAWN = 1;
export const EVENT_OVER = 2;
export const EVENT_TICK = 4;

export const SUBMIT_OK = 'ok';
export const SUBMIT_SHORT = 'short';
export const SUBMIT_CHAIN = 'chain';
export const SUBMIT_UNKNOWN = 'unknown';

const LETTERS = Object.keys(WEIGHTS);
const TOTAL_WEIGHT = LETTERS.reduce((sum, letter) => sum + WEIGHTS[letter], 0);

/** Pick a falling letter: common letters rain more often, and the letter the chain needs
 * next rains more often still, so a chain never stalls for want of one letter. */
function pickLetter(random, chainLetter) {
  let total = TOTAL_WEIGHT + (chainLetter === null ? 0 : CHAIN_LETTER_BOOST);
  let roll = random() * total;
  for (let index = 0; index < LETTERS.length; index += 1) {
    const letter = LETTERS[index];
    roll -= WEIGHTS[letter] + (letter === chainLetter ? CHAIN_LETTER_BOOST : 0);
    if (roll <= 0) return letter;
  }
  return 'E';
}

export function createWorld(random) {
  const columns = [];
  for (let c = 0; c < BOARD.columns; c += 1) columns.push([]);
  const tray = [];
  const wordsFound = [];
  let nextTileId = 1;

  const state = {
    columns,
    tray,
    wordsFound,
    score: 0,
    chainLetter: null,
    chainCount: 0,
    timeLeft: ROUND_SECONDS,
    elapsed: 0,
    spawnTimer: SPAWN.firstDelay,
    over: false,
    overReason: null,
    message: '',
    messageKind: '',
    messageUntil: 0,
    bestWord: '',
    bestWordScore: 0,
    tilesTaken: 0,
    wordsSubmitted: 0,
  };

  function reset() {
    for (const column of columns) column.length = 0;
    tray.length = 0;
    wordsFound.length = 0;
    nextTileId = 1;
    state.score = 0;
    state.chainLetter = null;
    state.chainCount = 0;
    state.timeLeft = ROUND_SECONDS;
    state.elapsed = 0;
    state.spawnTimer = SPAWN.firstDelay;
    state.over = false;
    state.overReason = null;
    state.message = '';
    state.messageKind = '';
    state.messageUntil = 0;
    state.bestWord = '';
    state.bestWordScore = 0;
    state.tilesTaken = 0;
    state.wordsSubmitted = 0;
  }

  function setMessage(text, kind) {
    state.message = text;
    state.messageKind = kind;
    state.messageUntil = state.elapsed + 2.6;
  }

  /** The spawn interval shrinks as the round goes on: the rain gets heavier. */
  function spawnInterval() {
    const progress = Math.min(1, state.elapsed / ROUND_SECONDS);
    return SPAWN.startInterval + (SPAWN.endInterval - SPAWN.startInterval) * progress;
  }

  function spawnTile() {
    const open = [];
    for (let c = 0; c < BOARD.columns; c += 1) {
      if (columns[c].length < BOARD.maxHeight) open.push(c);
    }
    if (open.length === 0) {
      state.over = true;
      state.overReason = 'overflow';
      setMessage('The board overflowed!', 'bad');
      return EVENT_OVER;
    }
    const column = open[Math.floor(random() * open.length)];
    const letter = pickLetter(random, state.chainLetter);
    columns[column].push({ id: nextTileId, letter, vowel: VOWELS.has(letter) });
    nextTileId += 1;
    return EVENT_SPAWN;
  }

  /**
   * One fixed step. `paused` stops the clock and the rain. Returns EVENT_* flags; the caller
   * reads state.message for what to tell the player.
   */
  function step(dt, paused) {
    if (state.over || paused) return 0;
    let events = 0;
    state.elapsed += dt;
    state.timeLeft = Math.max(0, ROUND_SECONDS - state.elapsed);
    if (state.timeLeft <= 0) {
      state.over = true;
      state.overReason = 'time';
      setMessage("Time's up!", 'good');
      return EVENT_OVER;
    }
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      events |= spawnTile();
      state.spawnTimer += spawnInterval();
    }
    if (state.message !== '' && state.elapsed > state.messageUntil) {
      state.message = '';
      state.messageKind = '';
    }
    return events | EVENT_TICK;
  }

  /** Take a tile off the board and put its letter in the tray. Returns false when the tray
   * is full. */
  function takeTile(columnIndex, tileIndex) {
    if (state.over) return false;
    if (tray.length >= TRAY.maxLetters) {
      setMessage('The tray is full — submit the word first!', 'bad');
      return false;
    }
    const column = columns[columnIndex];
    if (!column || tileIndex < 0 || tileIndex >= column.length) return false;
    const tile = column[tileIndex];
    column.splice(tileIndex, 1);
    tray.push({ id: tile.id, letter: tile.letter, column: columnIndex });
    state.tilesTaken += 1;
    return true;
  }

  /** Take the lowest tile on the board with this letter (what typing a letter does). */
  function takeLetter(letter) {
    if (state.over) return false;
    let best = null;
    for (let c = 0; c < BOARD.columns; c += 1) {
      const column = columns[c];
      for (let index = 0; index < column.length; index += 1) {
        if (column[index].letter === letter) {
          if (best === null || index < best.index) best = { column: c, index };
          break;
        }
      }
    }
    if (best === null) return false;
    return takeTile(best.column, best.index);
  }

  /** Put the last tray letter back on top of the column it came from. */
  function returnLast() {
    const taken = tray.pop();
    if (!taken) return false;
    columns[taken.column].push({ id: taken.id, letter: taken.letter, vowel: VOWELS.has(taken.letter) });
    return true;
  }

  /** Put every tray letter back where it came from. */
  function clearTray() {
    while (tray.length > 0) returnLast();
  }

  /** Put one tray letter (by tray position) back on top of the column it came from. */
  function returnTrayLetter(index) {
    if (index < 0 || index >= tray.length) return false;
    const taken = tray[index];
    tray.splice(index, 1);
    columns[taken.column].push({ id: taken.id, letter: taken.letter, vowel: VOWELS.has(taken.letter) });
    return true;
  }

  /** The word the tray spells right now. */
  function trayWord() {
    let word = '';
    for (const taken of tray) word += taken.letter;
    return word;
  }

  /**
   * Submit the tray's word. A word counts when it is long enough, starts with the chain
   * letter (when a chain is going) and is in the word list. A good word scores, joins the
   * chain, and sets the next chain letter to its own last letter.
   */
  function submit() {
    if (state.over) return SUBMIT_UNKNOWN;
    const word = trayWord();
    if (word.length < MIN_WORD) {
      setMessage(`Too short — words need ${MIN_WORD} letters or more.`, 'bad');
      return SUBMIT_SHORT;
    }
    if (state.chainLetter !== null && word[0] !== state.chainLetter) {
      setMessage(`The chain needs a word starting with ${state.chainLetter}.`, 'bad');
      return SUBMIT_CHAIN;
    }
    if (!WORD_SET.has(word.toLowerCase())) {
      setMessage(`"${word}" is not in the word list — try another.`, 'bad');
      return SUBMIT_UNKNOWN;
    }
    let points = word.length * SCORE.perLetter + state.chainCount * SCORE.chainBonusPerWord;
    let extra = '';
    if (word.length >= SCORE.veryLongAt) {
      points += SCORE.veryLongBonus;
      extra = ' Very long word!';
    } else if (word.length >= SCORE.longWordAt) {
      points += SCORE.longWordBonus;
      extra = ' Long word!';
    }
    state.score += points;
    state.wordsSubmitted += 1;
    if (points > state.bestWordScore) {
      state.bestWordScore = points;
      state.bestWord = word;
    }
    wordsFound.push(word);
    tray.length = 0;
    state.chainLetter = word[word.length - 1];
    state.chainCount += 1;
    const chainNote = state.chainCount > 1 ? ` Chain x${state.chainCount}!` : '';
    setMessage(`"${word}" +${points}!${chainNote}${extra} Next word starts with ${state.chainLetter}.`, 'good');
    return SUBMIT_OK;
  }

  reset();
  return {
    state,
    reset,
    step,
    takeTile,
    takeLetter,
    returnLast,
    returnTrayLetter,
    clearTray,
    trayWord,
    submit,
  };
}
