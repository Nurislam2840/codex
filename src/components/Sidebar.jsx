import React, { useState, useRef } from 'react';
import { FiSearch, FiPlus, FiUpload, FiLink, FiX } from 'react-icons/fi';
import FileListItem from './FileListItem';
import { ACCEPTED_EXTENSIONS } from '../utils/languages';

export default function Sidebar({
  open, onClose, files, activeId, onSelect, onNewFile,
  onImportDevice, onImportUrl, onRename, onDuplicate, onDelete, onReorder,
}) {
  const [query, setQuery] = useState('');
  const [dragId, setDragId] = useState(null);
  const inputRef = useRef(null);

  const q = query.trim().toLowerCase();
  const list = q ? files.filter(f => f.name.toLowerCase().includes(q)) : files;

  const handleLocalFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onImportDevice(file.name, String(ev.target.result ?? ''));
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-head">
          <div className="sidebar-title">
            <span className="eyebrow">Explorer</span>
            <span className="count">{files.length}</span>
          </div>
          <div className="sidebar-head-actions">
            <button className="icon-btn accent" onClick={onNewFile} title="New file" aria-label="New file">
              <FiPlus size={18} />
            </button>
            <button className="icon-btn" onClick={onClose} title="Close" aria-label="Close explorer">
              <FiX size={18} />
            </button>
          </div>
        </div>

        <div className="search">
          <FiSearch size={15} />
          <input
            type="text"
            placeholder="Search files"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <ul className="file-list">
          {list.map(f => (
            <FileListItem
              key={f.id}
              file={f}
              active={f.id === activeId}
              dragging={dragId === f.id}
              onOpen={() => { onSelect(f.id); setQuery(''); onClose(); }}
              onRename={onRename}
              onDuplicate={onDuplicate}
              onDelete={onDelete}
              onDragStart={(id) => setDragId(id)}
              onDropOn={(toId) => {
                if (dragId && dragId !== toId) onReorder(dragId, toId);
                setDragId(null);
              }}
            />
          ))}
          {list.length === 0 && (
            <li className="empty-files">{files.length ? 'No matching files' : 'No files yet'}</li>
          )}
        </ul>

        <div className="sidebar-foot">
          <button className="btn" onClick={() => inputRef.current?.click()}>
            <FiUpload size={15} /> Open file
          </button>
          <button className="btn" onClick={onImportUrl}>
            <FiLink size={15} /> From URL
          </button>
          <input type="file" ref={inputRef} hidden accept={ACCEPTED_EXTENSIONS} onChange={handleLocalFile} />
        </div>
      </aside>
      {open && <div className="scrim" onClick={onClose} />}
    </>
  );
}