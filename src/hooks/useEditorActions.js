import { useCallback, useRef } from 'react';

export const useEditorActions = (editorRef) => {
  const safeRange = useCallback((sl, sc, el, ec) => {
    const monaco = window.monaco;
    if (monaco?.Range) return new monaco.Range(sl, sc, el, ec);
    return { startLineNumber: sl, startColumn: sc, endLineNumber: el, endColumn: ec };
  }, []);

  const getSelectedText = useCallback(() => {
    const ed = editorRef.current; if (!ed) return '';
    const sel = ed.getSelection(); const model = ed.getModel();
    return sel && !sel.isEmpty() && model ? model.getValueInRange(sel) : '';
  }, [editorRef]);

  const focus = useCallback(() => editorRef.current?.focus(), [editorRef]);

  const insert = useCallback((text) => {
    const ed = editorRef.current; if (!ed) return;
    ed.executeEdits('', [{ range: ed.getSelection(), text, forceMoveMarkers: true }]);
    ed.focus();
  }, [editorRef]);

  const tab = useCallback(() => {
    const ed = editorRef.current; if (!ed) return;
    const sel = ed.getSelection(); const model = ed.getModel(); if (!model) return;
    if (sel && !sel.isEmpty()) {
      const edits = [];
      for (let i = sel.startLineNumber; i <= sel.endLineNumber; i++) {
        edits.push({ range: safeRange(i, 1, i, 1), text: '    ', forceMoveMarkers: true });
      }
      ed.executeEdits('', edits);
    } else {
      ed.executeEdits('', [{ range: sel, text: '    ', forceMoveMarkers: true }]);
    }
    ed.focus();
  }, [editorRef, safeRange]);

  const enter = useCallback(() => {
    const ed = editorRef.current; if (!ed) return;
    const model = ed.getModel(); const pos = ed.getPosition();
    if (!model || !pos) return;
    const line = model.getLineContent(pos.lineNumber);
    const before = line.substring(0, pos.column - 1);
    const match = before.match(/^(\s*)/);
    const indent = match ? match[0] : '';
    ed.executeEdits('', [{ range: ed.getSelection(), text: '\n' + indent, forceMoveMarkers: true }]);
    ed.focus();
  }, [editorRef]);

  const backspace = useCallback(() => {
    const ed = editorRef.current; if (!ed) return;
    const model = ed.getModel(); if (!model) return;
    const sel = ed.getSelection(); const pos = ed.getPosition();
    if (!pos) return;
    if (sel && !sel.isEmpty()) {
      ed.executeEdits('', [{ range: sel, text: '' }]);
      ed.focus(); return;
    }
    if (pos.column > 1) {
      ed.executeEdits('', [{ range: safeRange(pos.lineNumber, pos.column - 1, pos.lineNumber, pos.column), text: '' }]);
      ed.setPosition({ lineNumber: pos.lineNumber, column: pos.column - 1 });
    } else if (pos.lineNumber > 1) {
      const prevLen = model.getLineMaxColumn(pos.lineNumber - 1);
      ed.executeEdits('', [{ range: safeRange(pos.lineNumber - 1, prevLen, pos.lineNumber, 1), text: '' }]);
      ed.setPosition({ lineNumber: pos.lineNumber - 1, column: prevLen });
    }
    ed.focus();
  }, [editorRef, safeRange]);

  const undo = useCallback(() => { editorRef.current?.trigger('keyboard', 'undo'); editorRef.current?.focus(); }, [editorRef]);
  const redo = useCallback(() => { editorRef.current?.trigger('keyboard', 'redo'); editorRef.current?.focus(); }, [editorRef]);
  const selectAll = useCallback(() => {
    const ed = editorRef.current; const model = ed?.getModel();
    if (ed && model) ed.setSelection(model.getFullModelRange());
    ed?.focus();
  }, [editorRef]);
  const selectLine = useCallback(() => {
    const ed = editorRef.current; const model = ed?.getModel(); const pos = ed?.getPosition();
    if (ed && model && pos) ed.setSelection(safeRange(pos.lineNumber, 1, pos.lineNumber, model.getLineMaxColumn(pos.lineNumber)));
    ed?.focus();
  }, [editorRef, safeRange]);
  const clearSelection = useCallback(() => {
    const ed = editorRef.current; const pos = ed?.getPosition();
    if (ed && pos) ed.setPosition(pos);
    ed?.focus();
  }, [editorRef]);
  const deleteSelection = useCallback(() => {
    const ed = editorRef.current; if (!ed) return;
    ed.executeEdits('', [{ range: ed.getSelection(), text: '' }]);
    ed.focus();
  }, [editorRef]);
  const replaceSelection = useCallback((text) => {
    const ed = editorRef.current; if (!ed) return;
    ed.executeEdits('', [{ range: ed.getSelection(), text, forceMoveMarkers: true }]);
    ed.focus();
  }, [editorRef]);

  return {
    safeRange, getSelectedText, focus, insert, tab, enter, backspace,
    undo, redo, selectAll, selectLine, clearSelection, deleteSelection, replaceSelection,
  };
};