import React, { useState, useRef } from 'react';
import {
  FiSearch, FiPlus, FiUpload, FiLink, FiDownloadCloud, FiShare2,
} from 'react-icons/fi';
import FileListItem from './FileListItem';
import { getLanguage, ACCEPTED_EXTENSIONS } from '../utils/languages';

export default function Sidebar({
  open, onClose, files, activeFileId, onSelectFile,
  onCreateFile, onImportDevice, onImportUrl, onExportZip, onShareUrl,
  onRenameFile, onDeleteFile, onReorderFile,
}) {
  const [query, setQuery] = useState('');
  const [draggingId, setDraggingId] = useState(null);
  const fileInputRef = useRef(null);

  const filtered = files.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

  const handleLocalFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onImportDevice(file.name, ev.target.result);
    reader.readAsText(file);
    e.target.value = null;
  };

  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span>Explorer</span>
          <button onClick={onCreateFile} className="icon-btn"><FiPlus size={18} /></button>
        </div>
        <div className="sidebar-search">
          <FiSearch size={16} color="var(--text-secondary)" />
          <input
            type="text" placeholder="Search files..."
            value={query} onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="sidebar-actions">
          <button onClick={() => fileInputRef.current.click()}><FiUpload size={16} /> Open from Device</button>
          <button onClick={onImportUrl}><FiLink size={16} /> Import URL</button>
          <button onClick={onExportZip}><FiDownloadCloud size={16} /> Export Project</button>
          <button onClick={onShareUrl}><FiShare2 size={16} /> Share Code</button>
          <input
            type="file" ref={fileInputRef} style={{ display: 'none' }}
            accept={ACCEPTED_EXTENSIONS}
            onChange={handleLocalFile}
          />
        </div>
        <ul className="file-list">
          {filtered.map(f => (
            <FileListItem
              key={f.id}
              file={f}
              active={activeFileId === f.id}
              dragging={draggingId === f.id}
              onClick={() => { onSelectFile(f.id); setQuery(''); onClose(); }} // <-- Clear Query Fix
              onRename={onRenameFile}
              onDelete={onDeleteFile}
              onDragStart={(e, id) => { setDraggingId(id); e.dataTransfer.effectAllowed = 'move'; }}
              onDragOver={() => {}}
              onDrop={(e, toId) => { if (draggingId && draggingId !== toId) onReorderFile(draggingId, toId); setDraggingId(null); }}
            />
          ))}
          {filtered.length === 0 && <li className="empty-files">No files found</li>}
        </ul>
      </aside>
      {open && <div className="overlay" onClick={onClose} />}
    </>
  );
}