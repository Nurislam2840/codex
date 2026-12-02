import React from 'react';
import { FiRotateCcw, FiRotateCw, FiCornerDownLeft, FiDelete } from 'react-icons/fi';
import { haptic } from '../utils/haptics';

// Keeps the keyboard open: pressing a button must not move focus out of the editor.
const keepFocus = (e) => e.preventDefault();

export default function MobileToolbar({ onUndo, onRedo, onTab, onEnter, onDelete }) {
  const press = (fn) => () => { haptic(); fn(); };

  return (
    <div className="kbar" role="toolbar" aria-label="Editor keys" onPointerDown={keepFocus}>
      <div className="kbar-group">
        <button onClick={press(onUndo)} aria-label="Undo"><FiRotateCcw size={17} /></button>
        <button onClick={press(onRedo)} aria-label="Redo"><FiRotateCw size={17} /></button>
      </div>
      <span className="kbar-sep" />
      <div className="kbar-group">
        <button onClick={press(onTab)} className="kbar-text">Tab</button>
        <button onClick={press(onEnter)} aria-label="New line"><FiCornerDownLeft size={17} /></button>
        <button onClick={press(onDelete)} aria-label="Backspace" className="danger"><FiDelete size={17} /></button>
      </div>
    </div>
  );
}