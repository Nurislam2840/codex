import React, { useState } from 'react';
import Sheet from './Sheet';
import LangBadge from './LangBadge';
import { TEMPLATES } from '../utils/templates';

const INVALID = /[\\/:*?"<>|]/;

export default function NewFileSheet({ onClose, onCreate, existingNames }) {
  const [tplId, setTplId] = useState(TEMPLATES[0].id);
  const [name, setName] = useState(TEMPLATES[0].name);
  const [error, setError] = useState('');
  const tpl = TEMPLATES.find(t => t.id === tplId) || TEMPLATES[0];

  const pick = (t) => {
    setTplId(t.id);
    setName(t.name);
    setError('');
  };

  const submit = () => {
    const clean = name.trim();
    if (!clean) { setError('Enter a file name'); return; }
    if (INVALID.test(clean)) { setError('The name contains characters that are not allowed'); return; }
    if (existingNames.includes(clean.toLowerCase())) { setError('A file with this name already exists'); return; }
    onCreate(clean, tpl.content);
  };

  return (
    <Sheet
      title="New file"
      subtitle="Pick a template, then name your file"
      onClose={onClose}
      footer={
        <>
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={submit}>Create file</button>
        </>
      }
    >
      <div className="template-grid">
        {TEMPLATES.map(t => (
          <button key={t.id} className={`template-card ${t.id === tplId ? 'active' : ''}`} onClick={() => pick(t)}>
            <LangBadge language={t.language} size={28} />
            <span className="t-label">{t.label}</span>
            <span className="t-hint">{t.hint}</span>
          </button>
        ))}
      </div>

      <label className="field-label" htmlFor="new-file-name">File name</label>
      <input
        id="new-file-name"
        className="text-input"
        value={name}
        autoFocus
        onChange={(e) => { setName(e.target.value); setError(''); }}
        onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
        placeholder="e.g. index.html"
      />
      <div className="form-error" role="alert">{error}</div>
    </Sheet>
  );
}