import React from 'react';
import { FiEdit2, FiX } from 'react-icons/fi';
import { getFileIcon } from '../utils/languages';

export default function FileListItem({
  file, active, onClick, onRename, onDelete,
  onDragStart, onDragOver, onDrop, dragging,
}) {
  return (
    <li
      className={`${active ? 'active' : ''} ${dragging ? 'dragging' : ''}`}
      onClick={onClick}
      draggable
      onDragStart={(e) => onDragStart(e, file.id)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(e, file.id); }}
      onDrop={(e) => { e.preventDefault(); onDrop(e, file.id); }}
    >
      <span className="file-icon">{getFileIcon(file.name)}</span>
      <span className="file-name">{file.name}</span>
      <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onRename(file.id); }}>
        <FiEdit2 size={14} />
      </button>
      <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onDelete(file.id); }}>
        <FiX size={16} />
      </button>
    </li>
  );
}