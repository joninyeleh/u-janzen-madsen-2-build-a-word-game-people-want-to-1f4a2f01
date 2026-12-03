// Keyboard and pointer input. Letters are queued as one-shot presses and taken once by the
// loop, so a press between two frames is never lost and never counted twice. Pointer position
// is kept in canvas pixels for hover and clicks; main.js turns it into board coordinates
// with the renderer's toLogical().

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_SUBMIT = 4;
export const ACTION_BACKSPACE = 8;
export const ACTION_CLEAR = 16;

const CONFIRM = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP', 'Escape']);

export function createInput(target) {
  let actions = 0;
  const letters = [];
  const pointer = { x: -1, y: -1, clicked: false };

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Backspace') {
      if (!event.repeat) actions |= ACTION_BACKSPACE;
    } else if (event.code === 'Enter') {
      if (!event.repeat) actions |= ACTION_SUBMIT;
    } else if (event.code === 'KeyC' && (event.ctrlKey || event.metaKey)) {
      // Ctrl+C still copies: never swallow it.
      return;
    } else if (event.code.startsWith('Key') && event.code.length === 4 && !PAUSE.has(event.code)) {
      // A pause key is an action, not a letter: KeyP would otherwise be typed as 'P'.
      if (!event.repeat) letters.push(event.code[3]);
    } else if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else return;
    event.preventDefault();
  });
  target.addEventListener('pointermove', (event) => {
    const rect = target.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
  });
  target.addEventListener('pointerdown', (event) => {
    const rect = target.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.clicked = true;
  });
  window.addEventListener('blur', () => {
    pointer.x = -1;
    pointer.y = -1;
  });

  return {
    pointer,
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Letters typed since the last call, in order. */
    takeLetters() {
      const taken = letters.splice(0, letters.length);
      return taken;
    },
    /** Whether the pointer was pressed since the last call (consumed by the caller). */
    takeClick() {
      const clicked = pointer.clicked;
      pointer.clicked = false;
      return clicked;
    },
  };
}
