import React from 'react';

const timeAgo = (t) => {
  if (!t) return 'never';
  const diff = Math.floor((Date.now() - t) / 1000);
  if (diff < 5) return 'just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
};

export default function StatusBar({ language, cursor, lastSaveTime }) {
  return (
    <footer className="status-bar">
      <div>{(language || 'TXT').toUpperCase()}</div>
      <div>Ln {cursor.line}, Col {cursor.col}</div>
      <div>{lastSaveTime && `Saved ${timeAgo(lastSaveTime)}`}</div>
    </footer>
  );
}