import React from 'react';
import { FiGitBranch, FiCloud } from 'react-icons/fi';

const timeAgo = (t) => {
  if (!t) return 'never';
  const diff = Math.floor((Date.now() - t) / 1000);
  if (diff < 5) return 'just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

export default function StatusBar({ language, cursor, lastSaveTime, onSave }) {
  return (
    <footer className="status-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FiGitBranch size={12} /> main
      </div>
      <div>{(language || 'TXT').toUpperCase()} | Ln {cursor.line}, Col {cursor.col}</div>
      <div 
        onClick={onSave}
        style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
        title="Click to save"
      >
        <FiCloud size={14} /> {lastSaveTime ? timeAgo(lastSaveTime) : 'Save'}
      </div>
    </footer>
  );
}