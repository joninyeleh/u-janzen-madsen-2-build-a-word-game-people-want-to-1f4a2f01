// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there. The game
// moves between four screens: title (with the how-to-play panel), play, paused and game over.
//
// ?seed=N fixes the falling pattern. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_OVER } from './world.js';
import { ACTION_BACKSPACE, ACTION_CONFIRM, ACTION_PAUSE, ACTION_SUBMIT, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best, { tile: null, slot: null });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each
  // submitted word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing. 90 seconds. Spell a word to start the chain.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Round over. Score ${world.state.score}. Best ${best}.`);
  }

  function handleClick() {
    if (!input.takeClick()) return;
    const logical = renderer.toLogical(input.pointer.x, input.pointer.y);
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
      startGame();
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    const button = renderer.buttonAt(logical.x, logical.y);
    if (button === 'submit') {
      world.submit();
      return;
    }
    if (button === 'clear') {
      world.clearTray();
      return;
    }
    const slot = renderer.traySlotAt(logical.x, logical.y);
    if (slot !== null && slot < world.state.tray.length) {
      world.returnTrayLetter(slot);
      return;
    }
    const tile = renderer.tileAt(world.state, logical.x, logical.y);
    if (tile !== null) world.takeTile(tile.column, tile.index);
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_PAUSE) {
      if (screen === SCREEN_PLAY) {
        screen = SCREEN_PAUSED;
        announce('Paused.');
      } else if (screen === SCREEN_PAUSED) {
        screen = SCREEN_PLAY;
        announce('Playing.');
      }
      return;
    }
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    if (actions & ACTION_SUBMIT) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_PLAY) world.submit();
    }
    if (actions & ACTION_BACKSPACE && screen === SCREEN_PLAY) world.returnLast();
    if (screen === SCREEN_PLAY) {
      for (const letter of input.takeLetters()) world.takeLetter(letter);
    } else {
      input.takeLetters();
    }
  }

  function hover() {
    if (screen !== SCREEN_PLAY || input.pointer.x < 0) return { tile: null, slot: null };
    const logical = renderer.toLogical(input.pointer.x, input.pointer.y);
    return {
      tile: renderer.tileAt(world.state, logical.x, logical.y),
      slot: renderer.traySlotAt(logical.x, logical.y),
    };
  }

  function step() {
    if (screen === SCREEN_TITLE) {
      // A living backdrop: tiles keep falling behind the how-to panel.
      if (world.step(STEP, false) & EVENT_OVER) world.reset();
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    if (world.step(STEP, false) & EVENT_OVER) endGame();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleClick();
    handleActions();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, best, hover());
  }

  // Leaving the tab pauses a running game rather than letting tiles fall unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });
  // A script error is announced in the status line instead of failing silently.
  window.addEventListener('error', (event) => {
    announce(`Error: ${event.message}`);
  });

  announce('Wordfall Chain. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
