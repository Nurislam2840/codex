import { useEffect } from 'react';
import { haptic } from '../utils/haptics';

const HOLD_MS = 380;      // how long a finger must rest to start selecting
const MOVE_TOLERANCE = 10; // px a finger may move before the hold is cancelled

// Touch selection like a phone text field:
// long-press to start, drag to extend, lift to finish.
// Quick drags still scroll the editor as usual.
export const useTouchSelection = (editorRef, containerRef) => {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    let timer = null;
    let startX = 0;
    let startY = 0;
    let anchor = null;
    let selecting = false;

    const clearTimer = () => { clearTimeout(timer); timer = null; };
    const positionAt = (ed, x, y) => ed.getTargetAtClientPoint(x, y)?.position ?? null;

    const onDown = (e) => {
      if (e.pointerType !== 'touch') return;
      startX = e.clientX;
      startY = e.clientY;
      clearTimer();
      timer = setTimeout(() => {
        const ed = editorRef.current;
        if (!ed) return;
        const pos = positionAt(ed, startX, startY);
        if (!pos) return;
        selecting = true;
        anchor = pos;
        ed.setPosition(pos);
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
      if (!pos || !anchor || !window.monaco) return;
      const R = window.monaco.Range;
      const before = pos.lineNumber < anchor.lineNumber ||
        (pos.lineNumber === anchor.lineNumber && pos.column < anchor.column);
      const range = before
        ? new R(pos.lineNumber, pos.column, anchor.lineNumber, anchor.column)
        : new R(anchor.lineNumber, anchor.column, pos.lineNumber, pos.column);
      ed.setSelection(range);
    };

    const onUp = (e) => {
      if (e.pointerType !== 'touch') return;
      clearTimer();
      if (selecting) {
        selecting = false;
        anchor = null;
        el.classList.remove('selecting');
      }
    };

    // Long-press would otherwise open the browser's text menu over the editor.
    const onContext = (e) => {
      if (window.matchMedia('(pointer: coarse)').matches) e.preventDefault();
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('contextmenu', onContext, true);
    return () => {
      clearTimer();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('contextmenu', onContext, true);
    };
  }, [editorRef, containerRef]);
};