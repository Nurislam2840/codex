import React from 'react';
import { FiCloud } from 'react-icons/fi';
import { getLangMeta } from '../utils/languages';

const timeAgo = (t) => {
  if (!t) return '';
  const diff = Math.floor((Date.now() - t) / 1000);
  if (diff < 5) return 'just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

export default function StatusBar({ file, dirty, cursor, selection, lastSaveTime, tabSize, onSave }) {
  const meta = getLangMeta(file?.language);
  let saveText = 'Saved';
  if (dirty) saveText = 'Unsaved changes';
  else if (lastSaveTime) saveText = `Saved ${timeAgo(lastSaveTime)}`;

  return (
    <footer className="status-bar">
      <button className={`status-save ${dirty ? 'dirty' : ''}`} onClick={onSave} title="Save (Ctrl+S)">
        <FiCloud size={13} /> {saveText}
      </button>
      <span className="status-center">
        Ln {cursor.line}, Col {cursor.col}{selection ? ` (${selection} selected)` : ''}
      </span>
      <span className="status-right">
        <span className="status-enc">Spaces: {tabSize}</span>
        <span className="status-enc">UTF-8</span>
        <span className="status-lang">{meta.label}</span>
      </span>
    </footer>
  );
}