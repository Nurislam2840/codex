import React from 'react';
import { FiX } from 'react-icons/fi';

const SHORTCUTS = [
  { keys: 'Ctrl + S', action: 'Save to device' },
  { keys: 'Ctrl + Enter', action: 'Toggle preview' },
  { keys: 'Ctrl + Shift + P', action: 'Command palette' },
  { keys: 'Ctrl + Shift + F', action: 'Format document' },
  { keys: 'Ctrl + Shift + N', action: 'New file' },
  { keys: 'Ctrl + /', action: 'Show shortcuts' },
  { keys: 'Esc', action: 'Close current dialog' },
];

export default function ShortcutsModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Keyboard Shortcuts</h2>
          <button className="icon-btn" onClick={onClose}><FiX size={24} /></button>
        </div>
        <div className="modal-body">
          {SHORTCUTS.map(s => (
            <div key={s.keys} className="shortcut-row">
              <kbd>{s.keys}</kbd>
              <span>{s.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}