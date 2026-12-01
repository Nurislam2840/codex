import React from 'react';
import { FiX } from 'react-icons/fi';
import LangBadge from './LangBadge';

export default function TabBar({ files, activeId, dirtyIds, onSelect, onClose }) {
  return (
    <div className="tab-bar" role="tablist">
      {files.map(f => {
        const active = f.id === activeId;
        return (
          <div
            key={f.id}
            role="tab"
            aria-selected={active}
            className={`tab ${active ? 'active' : ''}`}
            onClick={() => onSelect(f.id)}
            onMouseDown={(e) => {
              if (e.button === 1) { e.preventDefault(); onClose(f.id); }
            }}
            title={f.name}
          >
            <LangBadge language={f.language} size={16} />
            <span className="tab-name">{f.name}</span>
            {dirtyIds.has(f.id) && <span className="tab-dirty" title="Unsaved changes" />}
            <button
              className="tab-close"
              onClick={(e) => { e.stopPropagation(); onClose(f.id); }}
              aria-label={`Close ${f.name}`}
            >
              <FiX size={12} />
            </button>
          </div>
        );
      })}
    </div>
  );
}