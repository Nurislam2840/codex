import React from 'react';
import { FiEdit2, FiCopy, FiTrash2 } from 'react-icons/fi';
import LangBadge from './LangBadge';

export default function FileListItem({
  file, active, dragging, onOpen, onRename, onDuplicate, onDelete, onDragStart, onDropOn,
}) {
  return (
    <li
      className={`file-item ${active ? 'active' : ''} ${dragging ? 'dragging' : ''}`}
      onClick={onOpen}
      draggable
      onDragStart={() => onDragStart(file.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); onDropOn(file.id); }}
    >
      <LangBadge language={file.language} />
      <span className="file-name">{file.name}</span>
      <span className="file-actions">
        <button className="icon-btn" title="Rename" aria-label="Rename"
          onClick={(e) => { e.stopPropagation(); onRename(file.id); }}>
          <FiEdit2 size={13} />
        </button>
        <button className="icon-btn" title="Duplicate" aria-label="Duplicate"
          onClick={(e) => { e.stopPropagation(); onDuplicate(file.id); }}>
          <FiCopy size={13} />
        </button>
        <button className="icon-btn danger" title="Delete" aria-label="Delete"
          onClick={(e) => { e.stopPropagation(); onDelete(file.id); }}>
          <FiTrash2 size={13} />
        </button>
      </span>
    </li>
  );
}