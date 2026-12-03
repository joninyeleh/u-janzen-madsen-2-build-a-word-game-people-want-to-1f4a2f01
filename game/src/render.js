// Drawing only: the world's state and the current screen in, pixels out. The 1280x720
// playfield is scaled to fit the window and centred, the margin filled with the backdrop
// colour. Flat colours, rounded tiles, canvas text for the HUD and the panels. Nothing here
// knows the rules: it only paints what the world says.
import { BOARD, FIELD, FONT, PALETTE, ROUND_SECONDS, TRAY } from './config.js';
import { VOWELS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const PANEL_X = 600;
const PANEL_WIDTH = 632;
const SUBMIT_RECT = { x: 600, y: 600, width: 300, height: 56 };
const CLEAR_RECT = { x: 916, y: 600, width: 316, height: 56 };

/** y of the top edge of row `row` (row 0 is the bottom row). */
function rowTop(row) {
  return BOARD.topY + (BOARD.maxHeight - 1 - row) * BOARD.pitch;
}

function roundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align, weight) {
    const key = `${weight ?? 400} ${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight ?? 400} ${size}px ${FONT}`);
    context.font = fonts.get(key);
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = 'alphabetic';
    context.fillText(value, x, y);
  }

  /** Split `value` into lines that fit `width` at `size`. */
  function wrap(value, width, size, weight) {
    const key = `${weight ?? 400} ${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight ?? 400} ${size}px ${FONT}`);
    context.font = fonts.get(key);
    const words = value.split(' ');
    const lines = [];
    let line = '';
    for (const word of words) {
      const next = line === '' ? word : `${line} ${word}`;
      if (context.measureText(next).width <= width || line === '') line = next;
      else {
        lines.push(line);
        line = word;
      }
    }
    if (line !== '') lines.push(line);
    return lines;
  }

  function formatTime(seconds) {
    const total = Math.ceil(seconds);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  }

  function drawTile(letter, x, y, size, hover) {
    const vowel = VOWELS.has(letter);
    context.fillStyle = vowel ? PALETTE.tileVowel : PALETTE.tileConsonant;
    roundRect(context, x, y, size, size, 10);
    context.fill();
    if (hover) {
      context.strokeStyle = PALETTE.ink;
      context.lineWidth = 3;
      roundRect(context, x + 1.5, y + 1.5, size - 3, size - 3, 9);
      context.stroke();
    }
    text(letter, x + size / 2, y + size / 2 + size * 0.34, size * 0.58, PALETTE.tileText, 'center', 700);
  }

  function drawBoard(state, hoverTile) {
    context.fillStyle = PALETTE.board;
    roundRect(context, BOARD.x - 14, BOARD.topY - 14, BOARD.columns * BOARD.pitch + 28, BOARD.maxHeight * BOARD.pitch + 28, 14);
    context.fill();
    // The overflow line: a tile reaching above this line ends the round.
    context.strokeStyle = PALETTE.bad;
    context.lineWidth = 2;
    context.setLineDash([8, 6]);
    context.beginPath();
    context.moveTo(BOARD.x - 14, BOARD.topY - 14);
    context.lineTo(BOARD.x + BOARD.columns * BOARD.pitch + 14, BOARD.topY - 14);
    context.stroke();
    context.setLineDash([]);
    for (let c = 0; c < BOARD.columns; c += 1) {
      const column = state.columns[c];
      for (let row = 0; row < column.length; row += 1) {
        const tile = column[row];
        const x = BOARD.x + c * BOARD.pitch;
        const y = rowTop(row);
        const hover = hoverTile !== null && hoverTile.column === c && hoverTile.index === row;
        drawTile(tile.letter, x, y, BOARD.tile, hover);
      }
    }
    // Ground line under the board.
    context.fillStyle = PALETTE.boardLine;
    context.fillRect(BOARD.x - 14, rowTop(0) + BOARD.tile + 8, BOARD.columns * BOARD.pitch + 28, 4);
  }

  function drawTray(state, hoverSlot) {
    text('YOUR WORD', TRAY.x, TRAY.y - 10, 15, PALETTE.muted, 'left', 700);
    for (let slot = 0; slot < TRAY.maxLetters; slot += 1) {
      const x = TRAY.x + slot * TRAY.pitch;
      const taken = state.tray[slot];
      context.fillStyle = taken ? PALETTE.traySlotFull : PALETTE.traySlot;
      roundRect(context, x, TRAY.y, TRAY.slot, TRAY.slot, 10);
      context.fill();
      if (taken) {
        const hover = hoverSlot === slot;
        drawTile(taken.letter, x, TRAY.y, TRAY.slot, hover);
      } else {
        context.strokeStyle = PALETTE.boardLine;
        context.lineWidth = 2;
        roundRect(context, x + 1, TRAY.y + 1, TRAY.slot - 2, TRAY.slot - 2, 9);
        context.stroke();
      }
    }
    text('Click a tile or type its letter. Backspace returns a letter.', TRAY.x, TRAY.y + TRAY.slot + 24, 15, PALETTE.muted, 'left');
  }

  function drawHeader(state) {
    text('WORDFALL CHAIN', 48, 52, 32, PALETTE.ink, 'left', 800);
    text('SCORE', 640, 30, 15, PALETTE.muted, 'center', 700);
    text(String(state.score), 640, 62, 34, PALETTE.ink, 'center', 800);
    const low = state.timeLeft <= 15;
    text(`TIME ${formatTime(state.timeLeft)}`, 1232, 30, 15, low ? PALETTE.bad : PALETTE.muted, 'right', 700);
    const barWidth = 220;
    const barX = 1232 - barWidth;
    context.fillStyle = PALETTE.traySlot;
    roundRect(context, barX, 40, barWidth, 12, 6);
    context.fill();
    context.fillStyle = low ? PALETTE.timeBarLow : PALETTE.timeBar;
    const filled = Math.max(0, (state.timeLeft / ROUND_SECONDS) * barWidth);
    if (filled > 0) {
      roundRect(context, barX, 40, filled, 12, 6);
      context.fill();
    }
  }

  function drawSidePanel(state) {
    // The chain box: the letter the next word must start with.
    context.fillStyle = PALETTE.panel;
    roundRect(context, PANEL_X, 96, PANEL_WIDTH, 128, 14);
    context.fill();
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    roundRect(context, PANEL_X + 1, 97, PANEL_WIDTH - 2, 126, 13);
    context.stroke();
    text('NEXT WORD MUST START WITH', PANEL_X + 24, 132, 16, PALETTE.muted, 'left', 700);
    if (state.chainLetter === null) {
      text('ANY LETTER', PANEL_X + 24, 196, 44, PALETTE.chain, 'left', 800);
      text('First word is free — then the chain begins.', PANEL_X + 300, 190, 17, PALETTE.ink, 'left');
    } else {
      text(state.chainLetter, PANEL_X + 24, 200, 64, PALETTE.chain, 'left', 800);
      text(`Chain x${state.chainCount} — every word starts with`, PANEL_X + 120, 172, 17, PALETTE.ink, 'left');
      text('the last letter of the word before it.', PANEL_X + 120, 196, 17, PALETTE.ink, 'left');
    }

    // The words found so far.
    text(`WORDS FOUND — ${state.wordsFound.length}`, PANEL_X, 262, 16, PALETTE.muted, 'left', 700);
    if (state.wordsFound.length === 0) {
      text('No words yet. Spell your first word to start the chain!', PANEL_X, 296, 17, PALETTE.ink, 'left');
    } else {
      const shown = state.wordsFound.slice(-8);
      let x = PANEL_X;
      let y = 296;
      for (const word of shown) {
        context.font = `700 18px ${FONT}`;
        const width = context.measureText(word).width + 24;
        if (x + width > PANEL_X + PANEL_WIDTH) {
          x = PANEL_X;
          y += 40;
        }
        context.fillStyle = PALETTE.board;
        roundRect(context, x, y - 24, width, 32, 16);
        context.fill();
        text(word, x + 12, y, 18, PALETTE.ink, 'left', 700);
        x += width + 8;
      }
    }

    // Feedback: what the last submit did, and why.
    const messageLines = state.message === '' ? [''] : wrap(state.message, PANEL_WIDTH, 19, 600);
    text('FEEDBACK', PANEL_X, 452, 16, PALETTE.muted, 'left', 700);
    for (let index = 0; index < Math.min(3, messageLines.length); index += 1) {
      text(messageLines[index], PANEL_X, 484 + index * 26, 19, state.messageKind === 'bad' ? PALETTE.bad : PALETTE.good, 'left', 600);
    }

    // The two buttons.
    const buttons = [
      { rect: SUBMIT_RECT, label: 'SUBMIT WORD  (Enter)', active: state.tray.length >= 3 },
      { rect: CLEAR_RECT, label: 'CLEAR  (Bksp)', active: state.tray.length > 0 },
    ];
    for (const button of buttons) {
      context.fillStyle = button.active ? PALETTE.accent : PALETTE.traySlot;
      roundRect(context, button.rect.x, button.rect.y, button.rect.width, button.rect.height, 12);
      context.fill();
      text(button.label, button.rect.x + button.rect.width / 2, button.rect.y + 36, 20, button.active ? '#fffaf0' : PALETTE.muted, 'center', 700);
    }
    text('90 seconds. Spell words, keep the chain going, keep the board from overflowing.', PANEL_X, 692, 15, PALETTE.muted, 'left');
  }

  function drawPanel(title, lines, prompt, promptColor) {
    const width = 800;
    // Long lines wrap to the panel instead of running past its edge.
    const wrapped = [];
    for (const line of lines) {
      const parts = wrap(line.text, width - 90, line.size ?? 20, line.weight ?? 400);
      for (const part of parts) wrapped.push({ ...line, text: part });
    }
    const height = 150 + wrapped.length * 32 + 70;
    const x = (FIELD.width - width) / 2;
    const y = (FIELD.height - height) / 2;
    context.fillStyle = 'rgba(43, 38, 32, 0.45)';
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    context.fillStyle = PALETTE.panel;
    roundRect(context, x, y, width, height, 16);
    context.fill();
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    roundRect(context, x + 1, y + 1, width - 2, height - 2, 15);
    context.stroke();
    text(title, FIELD.width / 2, y + 72, 46, PALETTE.ink, 'center', 800);
    for (let index = 0; index < wrapped.length; index += 1) {
      const line = wrapped[index];
      text(line.text, FIELD.width / 2, y + 128 + index * 32, line.size ?? 20, line.color ?? PALETTE.ink, 'center', line.weight ?? 400);
    }
    text(prompt, FIELD.width / 2, y + height - 36, 22, promptColor ?? PALETTE.accent, 'center', 700);
  }

  const TITLE_LINES = [
    { text: 'Letter tiles rain into the columns. Click tiles — or type their', size: 20 },
    { text: 'letters — to spell a word, then SUBMIT it. A word needs 3+ letters', size: 20 },
    { text: 'and must be in the word list.', size: 20 },
    { text: 'THE TWIST — THE CHAIN: every word after the first must start', size: 20, color: PALETTE.chain, weight: 700 },
    { text: 'with the LAST letter of the word before it. CAT → TIGER → RAIN → NEST…', size: 20, color: PALETTE.chain, weight: 700 },
    { text: 'Long words pay more, and each chained word adds a bonus.', size: 20 },
    { text: 'If any column reaches the red overflow line, the round ends.', size: 20 },
    { text: 'You have 90 seconds. How long can you keep the chain alive?', size: 20 },
    { text: '', size: 20 },
    { text: 'CONTROLS — Mouse: click tiles, tray letters, SUBMIT / CLEAR.', size: 17, color: PALETTE.muted },
    { text: 'Keyboard: type letters, Enter submits, Backspace returns a letter, P pauses.', size: 17, color: PALETTE.muted },
  ];

  /** Paint one frame: the board, the HUD and the panel for the screen the game is on. */
  function draw(state, screen, best, hover) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    drawHeader(state);
    drawBoard(state, screen === SCREEN_PLAY ? hover.tile : null);
    drawTray(state, screen === SCREEN_PLAY ? hover.slot : null);
    drawSidePanel(state);
    if (screen === SCREEN_TITLE) {
      drawPanel('WORDFALL CHAIN', TITLE_LINES, 'Press SPACE or click to start', PALETTE.accent);
    } else if (screen === SCREEN_PAUSED) {
      drawPanel('Paused', [{ text: 'The tiles will wait for you.' }], 'Press P to resume');
    } else if (screen === SCREEN_OVER) {
      const reason = state.overReason === 'overflow'
        ? 'The board overflowed — a column hit the red line.'
        : "Time's up — the 90 seconds ran out.";
      const lines = [
        { text: reason, size: 20 },
        { text: `Final score: ${state.score}`, size: 26, weight: 800 },
        { text: `Words found: ${state.wordsFound.length}   •   Best word: ${state.bestWord === '' ? '—' : `${state.bestWord} (+${state.bestWordScore})`}   •   Best score: ${best}`, size: 19, color: PALETTE.muted },
        { text: state.wordsFound.length > 0 ? `Your chain: ${state.wordsFound.join(' → ')}` : 'No words this round — try again!', size: 18, color: PALETTE.muted },
      ];
      drawPanel('Round over', lines, 'Press SPACE or click to play again');
    }
  }

  /** Canvas pixels to logical playfield coordinates. */
  function toLogical(clientX, clientY) {
    return { x: (clientX - view.x) / view.scale, y: (clientY - view.y) / view.scale };
  }

  /** Which board tile is at logical point (x, y), or null. */
  function tileAt(state, x, y) {
    if (x < BOARD.x || y < BOARD.topY) return null;
    const column = Math.floor((x - BOARD.x) / BOARD.pitch);
    if (column < 0 || column >= BOARD.columns) return null;
    const tileX = BOARD.x + column * BOARD.pitch;
    if (x > tileX + BOARD.tile) return null;
    const fromTop = Math.floor((y - BOARD.topY) / BOARD.pitch);
    if (fromTop < 0 || fromTop >= BOARD.maxHeight) return null;
    const row = BOARD.maxHeight - 1 - fromTop;
    if (row < 0 || row >= state.columns[column].length) return null;
    return { column, index: row };
  }

  /** Which tray slot is at logical point (x, y), or null. */
  function traySlotAt(x, y) {
    if (y < TRAY.y || y > TRAY.y + TRAY.slot) return null;
    const slot = Math.floor((x - TRAY.x) / TRAY.pitch);
    if (slot < 0 || slot >= TRAY.maxLetters) return null;
    if (x > TRAY.x + slot * TRAY.pitch + TRAY.slot) return null;
    return slot;
  }

  /** Which button is at logical point (x, y): 'submit', 'clear', or null. */
  function buttonAt(x, y) {
    if (x >= SUBMIT_RECT.x && x <= SUBMIT_RECT.x + SUBMIT_RECT.width && y >= SUBMIT_RECT.y && y <= SUBMIT_RECT.y + SUBMIT_RECT.height) return 'submit';
    if (x >= CLEAR_RECT.x && x <= CLEAR_RECT.x + CLEAR_RECT.width && y >= CLEAR_RECT.y && y <= CLEAR_RECT.y + CLEAR_RECT.height) return 'clear';
    return null;
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, toLogical, tileAt, traySlotAt, buttonAt };
}
