import React, { useMemo, useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

export default function CommandPalette({ open, onClose, commands, recentIds, onRun }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const matched = commands.filter(c => c.label.toLowerCase().includes(q));
    if (!q) {
      const recent = recentIds
        .map(id => commands.find(c => c.id === id))
        .filter(Boolean);
      const others = matched.filter(c => !recent.find(r => r.id === c.id));
      return [...recent, ...others];
    }
    return matched;
  }, [commands, query, recentIds]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="command-palette" onClick={e => e.stopPropagation()}>
        <div className="cp-input-wrap">
          <FiSearch size={18} color="#8B949E" />
          <input
            type="text" placeholder="Type a command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <FiX size={20} className="icon-btn" onClick={onClose} />
        </div>
        <div className="cp-list">
          {filtered.length === 0 ? (
            <div className="cp-empty">No commands match</div>
          ) : filtered.map(cmd => (
            <button key={cmd.id} className="cp-item" onClick={() => { onRun(cmd); setQuery(''); }}>
              {cmd.icon}<span>{cmd.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}