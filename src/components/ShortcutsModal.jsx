import React from 'react';
import Sheet from './Sheet';

const SHORTCUTS = [
  { keys: 'Ctrl + S', action: 'Save' },
  { keys: 'Ctrl + Enter', action: 'Toggle preview' },
  { keys: 'Ctrl + Shift + P', action: 'Actions menu' },
  { keys: 'Ctrl + Shift + F', action: 'Format document' },
  { keys: 'Ctrl + Shift + N', action: 'New file' },
  { keys: 'Ctrl + F', action: 'Find and replace' },
  { keys: 'Ctrl + B', action: 'Toggle explorer' },
  { keys: 'Ctrl + ,', action: 'Open settings' },
  { keys: 'Ctrl + /', action: 'Keyboard shortcuts' },
  { keys: 'Esc', action: 'Close the open panel' },
];

export default function ShortcutsModal({ onClose }) {
  return (
    <Sheet title="Keyboard shortcuts" onClose={onClose}>
      {SHORTCUTS.map(s => (
        <div key={s.keys} className="shortcut-row">
          <span>{s.action}</span>
          <kbd>{s.keys}</kbd>
        </div>
      ))}
    </Sheet>
  );
}