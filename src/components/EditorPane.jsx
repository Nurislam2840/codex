import React, { useEffect, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView } from '@codemirror/view';
import { buildExtensions, applySettings, External } from '../utils/codemirror';

// CodeMirror editor. The app keeps the text in its file state; this component
// keeps one editor view and swaps in a separate state for each file, so each
// file keeps its own undo history and cursor.
export default function EditorPane({ file, settings, onChange, onReady, onCursor, onContextMenu }) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const fileIdRef = useRef(null);
  const statesRef = useRef(new Map());

  // Latest callbacks, so the editor never calls stale functions.
  const cbRef = useRef({});
  cbRef.current = { onChange, onReady, onCursor, onContextMenu };

  const [listener] = useState(() => EditorView.updateListener.of((u) => {
    const cb = cbRef.current;
    if (u.docChanged && !u.transactions.some(t => t.annotation(External))) {
      cb.onChange?.(u.state.doc.toString());
    }
    if (u.selectionSet || u.docChanged) emitCursor(u.state, cb);
  }));

  // Create the editor once.
  useEffect(() => {
    const view = new EditorView({
      state: EditorState.create({
        doc: file.content,
        extensions: buildExtensions(file, settings, listener),
      }),
      parent: hostRef.current,
    });
    viewRef.current = view;
    fileIdRef.current = file.id;

    // Desktop: right-click opens the app's menu. Touch: the browser's own selection handles.
    const onCtx = (e) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      e.preventDefault();
      cbRef.current.onContextMenu?.(e.clientX, e.clientY);
    };
    view.dom.addEventListener('contextmenu', onCtx);

    cbRef.current.onReady?.(view);
    emitCursor(view.state, cbRef.current);
    return () => {
      view.dom.removeEventListener('contextmenu', onCtx);
      cbRef.current.onReady?.(null);
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  // Switch file: keep the old file's state, load the new file's state.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    if (fileIdRef.current !== file.id) {
      statesRef.current.set(fileIdRef.current, view.state);
      const next = statesRef.current.get(file.id)
        || EditorState.create({ doc: file.content, extensions: buildExtensions(file, settings, listener) });
      view.setState(next);
      fileIdRef.current = file.id;
    }
    applySettings(view, file, settings);
    emitCursor(view.state, cbRef.current);
  }, [file.id, file.language, settings]);

  // Text changed from the app (formatting, file reload): update the editor.
  useEffect(() => {
    const view = viewRef.current;
    if (!view || fileIdRef.current !== file.id) return;
    const current = view.state.doc.toString();
    if (current !== file.content) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: file.content },
        annotations: External.of(true),
      });
    }
  }, [file.content, file.id]);

  return <div className="editor-wrapper" ref={hostRef} />;
}

function emitCursor(state, cb) {
  const sel = state.selection.main;
  const line = state.doc.lineAt(sel.head);
  cb.onCursor?.({
    line: line.number,
    col: sel.head - line.from + 1,
    selected: sel.empty ? 0 : state.sliceDoc(sel.from, sel.to).length,
  });
}