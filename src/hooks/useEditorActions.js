import { useMemo } from 'react';
import { undo, redo, insertTab, insertNewlineAndIndent, deleteCharBackward, selectAll } from '@codemirror/commands';
import { openSearchPanel } from '@codemirror/search';

// Editor commands used by the key bar, snippet bar, selection bar and menus.
// viewRef.current is the CodeMirror EditorView (null before the editor is ready).
export const useEditorActions = (viewRef) => useMemo(() => {
  const v = () => viewRef.current;
  const replace = (text) => {
    const view = v();
    if (!view) return;
    view.dispatch(view.state.replaceSelection(text));
    view.focus();
  };
  return {
    undo: () => { if (v()) undo(v()); },
    redo: () => { if (v()) redo(v()); },
    tab: () => { if (v()) insertTab(v()); },
    enter: () => { if (v()) insertNewlineAndIndent(v()); },
    backspace: () => { if (v()) deleteCharBackward(v()); },
    selectAll: () => { if (v()) selectAll(v()); },
    clearSelection: () => {
      const view = v();
      if (!view) return;
      view.dispatch({ selection: { anchor: view.state.selection.main.head } });
    },
    getSelectedText: () => {
      const view = v();
      if (!view) return '';
      const { from, to } = view.state.selection.main;
      return view.state.sliceDoc(from, to);
    },
    deleteSelection: () => replace(''),
    replaceSelection: (text) => replace(text),
    // Inserts text at the cursor and moves the caret to offset `caret` inside it.
    insertWithCaret: (text, caret) => {
      const view = v();
      if (!view) return;
      const { from, to } = view.state.selection.main;
      view.dispatch({
        changes: { from, to, insert: text },
        selection: { anchor: from + caret },
        scrollIntoView: true,
        userEvent: 'input',
      });
      view.focus();
    },
    find: () => { if (v()) openSearchPanel(v()); },
    focus: () => v()?.focus(),
  };
}, [viewRef]);