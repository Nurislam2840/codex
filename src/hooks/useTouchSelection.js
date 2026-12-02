import { useEffect } from 'react';
import { haptic } from '../utils/haptics';

const HOLD_MS = 380;       // how long a finger must rest to start selecting
const MOVE_TOLERANCE = 10; // px a finger may move before the hold is cancelled

// Compare two {lineNumber, column} positions: negative if a is before b.
const cmp = (a, b) => (a.lineNumber - b.lineNumber) || (a.column - b.column);

// Touch selection like a phone text field:
// long-press selects the word under the finger, dragging extends the selection,
// lifting the finger finishes it. Quick drags still scroll the editor.
export const useTouchSelection = (editorRef, containerRef) => {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    let timer = null;
    let startX = 0;
    let startY = 0;
    let selecting = false;
    let wordStart = null; // selection start: start of the word that was held
    let wordEnd = null;   // selection end: end of that word

    const clearTimer = () => { clearTimeout(timer); timer = null; };
    const positionAt = (ed, x, y) => ed.getTargetAtClientPoint(x, y)?.position ?? null;

    const select = (ed, from, to) => {
      const R = window.monaco.Range;
      ed.setSelection(new R(from.lineNumber, from.column, to.lineNumber, to.column));
    };

    const onDown = (e) => {
      if (e.pointerType !== 'touch') return;
      startX = e.clientX;
      startY = e.clientY;
      clearTimer();
      timer = setTimeout(() => {
        const ed = editorRef.current;
        const model = ed?.getModel();
        if (!ed || !model || !window.monaco) return;
        const pos = positionAt(ed, startX, startY);
        if (!pos) return;

        // Select the whole word under the finger, or just the position on a space.
        const word = model.getWordAtPosition(pos);
        wordStart = word
          ? { lineNumber: pos.lineNumber, column: word.startColumn }
          : pos;
        wordEnd = word
          ? { lineNumber: pos.lineNumber, column: word.endColumn }
          : pos;

        selecting = true;
        select(ed, wordStart, wordEnd);
        el.classList.add('selecting'); // stops the page from scrolling while dragging
        haptic(12);
      }, HOLD_MS);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'touch') return;
      if (!selecting) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > MOVE_TOLERANCE) clearTimer();
        return;
      }
      const ed = editorRef.current;
      const pos = ed && positionAt(ed, e.clientX, e.clientY);
      if (!pos) return;
      // Dragging before the held word extends backwards, after it extends forwards.
      if (cmp(pos, wordStart) < 0) {
        select(ed, pos, wordEnd);
      } else {
        select(ed, wordStart, cmp(pos, wordEnd) > 0 ? pos : wordEnd);
      }
    };

    const onUp = (e) => {
      if (e.pointerType !== 'touch') return;
      clearTimer();
      if (selecting) {
        selecting = false;
        el.classList.remove('selecting');
      }
    };

    // Long-press would otherwise open the browser's text menu over the editor.
    const onContext = (e) => {
      if (window.matchMedia('(pointer: coarse)').matches) e.preventDefault();
    };

    // Capture phase: this runs before the editor's own handlers see the touch.
    el.addEventListener('pointerdown', onDown, true);
    el.addEventListener('pointermove', onMove, true);
    el.addEventListener('pointerup', onUp, true);
    el.addEventListener('pointercancel', onUp, true);
    el.addEventListener('contextmenu', onContext, true);
    return () => {
      clearTimer();
      el.removeEventListener('pointerdown', onDown, true);
      el.removeEventListener('pointermove', onMove, true);
      el.removeEventListener('pointerup', onUp, true);
      el.removeEventListener('pointercancel', onUp, true);
      el.removeEventListener('contextmenu', onContext, true);
    };
  }, [editorRef, containerRef]);
};