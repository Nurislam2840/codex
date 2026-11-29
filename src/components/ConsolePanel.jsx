import React from 'react';
import { FiTrash2 } from 'react-icons/fi';

const logColor = (level) => {
  switch (level) {
    case 'error': return '#F85149';
    case 'warn': return '#D29922';
    case 'info': return '#58A6FF';
    default: return '#3FB950';
  }
};

export default function ConsolePanel({ logs, filter, setFilter, onClear }) {
  const filtered = logs.filter(l => filter === 'all' || l.level === filter);
  return (
    <div className="console-panel">
      <div className="console-header">
        <div className="console-filters">
          {['all', 'log', 'info', 'warn', 'error'].map(f => (
            <button key={f}
              className={`console-filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <button className="icon-btn" onClick={onClear}><FiTrash2 size={14} /></button>
      </div>
      <div className="console-output">
        {filtered.length === 0 ? (
          <span className="console-empty">No logs...</span>
        ) : filtered.map((log, i) => (
          <div key={i} className="log-line" style={{ color: logColor(log.level) }}>
            <span className="log-time">{log.time}</span>
            {log.message}
          </div>
        ))}
      </div>
    </div>
  );
}