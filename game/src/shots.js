// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world for a fixed number of steps, steered by a simple autopilot that looks for
// a word the board can spell and submits it, so the frame is what a short game really looks
// like and the same seed always gives the same frame.
import { MIN_WORD, STEP } from './config.js';
import { WORDS } from './words.js';
import { EVENT_OVER, SUBMIT_OK } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 6;
const PLAY_SECONDS = 40;
const END_LIMIT_SECONDS = 600;
/** How often, in seconds of game time, the autopilot tries to spell a word. */
const ACT_EVERY_SECONDS = 1.2;

/** Long words first: the autopilot prefers a word that scores well. */
const BY_LENGTH = [...WORDS].sort((a, b) => b.length - a.length || a.localeCompare(b));

/** The longest word the board can spell right now that obeys the chain rule, or null. */
function findWord(state) {
  const counts = new Map();
  for (const column of state.columns) {
    for (const tile of column) counts.set(tile.letter, (counts.get(tile.letter) ?? 0) + 1);
  }
  for (const word of BY_LENGTH) {
    const upper = word.toUpperCase();
    if (upper.length < MIN_WORD) continue;
    if (state.chainLetter !== null && upper[0] !== state.chainLetter) continue;
    const need = new Map();
    let possible = true;
    for (const letter of upper) {
      const count = (need.get(letter) ?? 0) + 1;
      need.set(letter, count);
      if (count > (counts.get(letter) ?? 0)) {
        possible = false;
        break;
      }
    }
    if (possible) return upper;
  }
  return null;
}

/** Spell and submit one word if the board allows it. */
function act(world) {
  const word = findWord(world.state);
  if (word === null) return false;
  for (const letter of word) {
    if (!world.takeLetter(letter)) return false;
  }
  return world.submit() === SUBMIT_OK;
}

/** Run the world forward for `seconds`, letting the autopilot act every so often. */
function playFor(world, seconds) {
  const steps = Math.round(seconds / STEP);
  const actEvery = Math.max(1, Math.round(ACT_EVERY_SECONDS / STEP));
  for (let index = 0; index < steps; index += 1) {
    if (world.step(STEP, false) & EVENT_OVER) return true;
    if (index % actEvery === 0) act(world);
  }
  return world.state.over;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) {
      if (world.step(STEP, false) & EVENT_OVER) {
        world.reset();
        break;
      }
    }
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    playFor(world, PLAY_SECONDS);
    // Leave a word half-built in the tray, so the frame shows the tray in use too.
    const word = findWord(world.state);
    if (word !== null) {
      world.takeLetter(word[0]);
      if (word.length > 1) world.takeLetter(word[1]);
    }
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  playFor(world, END_LIMIT_SECONDS);
  return { screen: SCREEN_OVER, best: world.state.score };
}
