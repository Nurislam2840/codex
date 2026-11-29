import React from 'react';
import {
  FiChevronsLeft, FiChevronsRight, FiCornerDownLeft, FiDelete,
  FiCopy,
} from 'react-icons/fi';

export default function MobileToolbar({
  onUndo, onRedo, onTab, onEnter, onDelete,
  selectionMode, onToggleSelectMode,
  onSelectLine, onSelectAll, onCopy, onClear,
  hasSelection,
}) {
  return (
    <>
      <div className="mobile-keyboard-toolbar">
        <button onClick={onUndo} title="Undo"><FiChevronsLeft /></button>
        <button onClick={onRedo} title="Redo"><FiChevronsRight /></button>
        <button onClick={onTab}>Tab</button>
        <button onClick={onEnter}><FiCornerDownLeft /></button>
        <button onClick={onDelete} className="delete-btn"><FiDelete /></button>
      </div>
      <div className="select-bar">
        <button className={selectionMode ? 'active' : ''} onClick={onToggleSelectMode}>
          {selectionMode ? 'Selecting…' : 'Select'}
        </button>
        <button onClick={onSelectLine}>Line</button>
        <button onClick={onSelectAll}>All</button>
        <button onClick={onCopy} disabled={!hasSelection}>
          <FiCopy size={14} /> Copy
        </button>
        <button onClick={onClear} disabled={!hasSelection}>Clear</button>
      </div>
    </>
  );
}