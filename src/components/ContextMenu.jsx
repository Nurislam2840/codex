import React from 'react';
import { FiScissors, FiCopy, FiClipboard, FiAlignLeft, FiTrash2 } from 'react-icons/fi';

export default function ContextMenu({ state, onClose, onCut, onCopy, onPaste, onSelectAll, onDelete, hasSelection }) {
  if (!state.visible) return null;
  return (
    <>
      <div className="ctx-backdrop" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
      <div className="ctx-menu" style={{ left: state.x, top: state.y }} onClick={e => e.stopPropagation()}>
        <button disabled={!hasSelection} onClick={onCut}><FiScissors size={15} /> Cut <kbd>Ctrl+X</kbd></button>
        <button disabled={!hasSelection} onClick={onCopy}><FiCopy size={15} /> Copy <kbd>Ctrl+C</kbd></button>
        <button onClick={onPaste}><FiClipboard size={15} /> Paste <kbd>Ctrl+V</kbd></button>
        <div className="ctx-sep" />
        <button onClick={onSelectAll}><FiAlignLeft size={15} /> Select All <kbd>Ctrl+A</kbd></button>
        <button disabled={!hasSelection} className="danger" onClick={onDelete}><FiTrash2 size={15} /> Delete</button>
      </div>
    </>
  );
}