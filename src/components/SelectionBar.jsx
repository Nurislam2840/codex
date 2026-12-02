import React from 'react';
import { FiCopy, FiScissors, FiClipboard, FiType, FiX } from 'react-icons/fi';
import { haptic } from '../utils/haptics';

// Floating bar shown over the editor while text is selected.
export default function SelectionBar({ onCopy, onCut, onPaste, onSelectAll, onClear }) {
  const press = (fn) => () => { haptic(); fn(); };
  return (
    <div className="sel-bar" role="toolbar" aria-label="Selection actions" onPointerDown={(e) => e.preventDefault()}>
      <button onClick={press(onCopy)}><FiCopy size={15} /> Copy</button>
      <button onClick={press(onCut)}><FiScissors size={15} /> Cut</button>
      <button onClick={press(onPaste)}><FiClipboard size={15} /> Paste</button>
      <button onClick={press(onSelectAll)}><FiType size={15} /> All</button>
      <button onClick={press(onClear)} aria-label="Clear selection"><FiX size={15} /></button>
    </div>
  );
}