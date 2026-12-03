import { useEffect } from 'react';
import { haptic } from '../utils/haptics';

// Compare two {lineNumber, column} positions: negative if a is before b.
const cmp = (a, b) => (a.lineNumber - b.lineNumber) || (a.column - b.column);

// Touch selection for the editor:
// long-press selects the word under the finger (the browser's long-press event
// is the trigger), then dragging extends the selection, and lifting finishes it.
// Quick drags still scroll the editor.
export const useTouchSelection = (editorRef, containerRef) => {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const isTouch = () => window.matchMedia('(pointer: coarse)').matches;
    let selecting = false;
    let wordStart = null; // start of the selection (start of the held word)
    let wordEnd = null;   // end of the selection (end of the held word)

    const select = (ed, from, to) => {
      const R = window.monaco.Range;
      ed.setSelection(new R(from.lineNumber, from.column, to.lineNumber, to.column));
    };

    // Long-press: browsers fire "contextmenu" after a steady press on touch screens.
    const onContext = (e) => {
      if (!isTouch()) return;
      e.preventDefault(); // no browser text menu over the editor
      const ed = editorRef.current;
      const model = ed?.getModel();
      if (!ed || !model || !window.monaco) return;
      const pos = ed.getTargetAtClientPoint(e.clientX, e.clientY)?.position;
      if (!pos) return;

      // Select the whole word under the finger, or just the spot if it is a space.
      const word = model.getWordAtPosition(pos);
      wordStart = word ? { lineNumber: pos.lineNumber, column: word.startColumn } : pos;
      wordEnd = word ? { lineNumber: pos.lineNumber, column: word.endColumn } : pos;
      select(ed, wordStart, wordEnd);

      selecting = true;
      el.classList.add('selecting'); // stops the page from scrolling while dragging
      haptic(12);
    };

    const onMove = (e) => {
      if (!selecting || e.pointerType !== 'touch') return;
      const ed = editorRef.current;
      const pos = ed?.getTargetAtClientPoint(e.clientX, e.clientY)?.position;
      if (!pos) return;
      // Dragging before the held word extends backwards, after it forwards.
      if (cmp(pos, wordStart) < 0) {
        select(ed, pos, wordEnd);
      } else {
        select(ed, wordStart, cmp(pos, wordEnd) > 0 ? pos : wordEnd);
      }
    };

    const endSelecting = (e) => {
      if (e.pointerType !== 'touch' || !selecting) return;
      selecting = false;
      el.classList.remove('selecting');
    };

    el.addEventListener('contextmenu', onContext, true);
    el.addEventListener('pointermove', onMove, true);
    el.addEventListener('pointerup', endSelecting, true);
    el.addEventListener('pointercancel', endSelecting, true);
    return () => {
      el.removeEventListener('contextmenu', onContext, true);
      el.removeEventListener('pointermove', onMove, true);
      el.removeEventListener('pointerup', endSelecting, true);
      el.removeEventListener('pointercancel', endSelecting, true);
    };
  }, [editorRef, containerRef]);
};