import React, { useState } from 'react';
import Sheet from './Sheet';
import { SYNTAX_TOKENS, EDITOR_COLORS, baseColor, tokenColor, isHex6 } from '../utils/themes';
import { SUPPORTED_LANGUAGES } from '../utils/codemirror';
import { getLangMeta } from '../utils/languages';
import { copyText } from '../utils/clipboard';

// A short sample using every colour, so changes are visible straight away.
const SAMPLE = [
  ['comment', '// Hello CodeX\n'],
  ['keyword', 'const '], ['variable', 'name '], ['operator', '= '],
  ['string', '"CodeX"'], ['operator', '; '], ['number', '42'], ['operator', ';\n'],
  ['keyword', 'function '], ['function', 'greet'], ['operator', '() {\n  '],
  ['type', 'String'], ['operator', ' '], ['atom', 'true'], ['operator', ' '], ['meta', '@Override'], ['operator', '\n}'],
];

const isValidSyntax = (obj) => {
  if (!obj || typeof obj !== 'object') return false;
  for (const mode of ['dark', 'light']) {
    const m = obj[mode];
    if (m === undefined) continue;
    for (const [k, v] of Object.entries(m)) {
      if (k === 'languages') {
        for (const lang of Object.values(v || {})) {
          if (!lang || typeof lang !== 'object') return false;
          if (!Object.values(lang).every(isHex6)) return false;
        }
      } else if (!isHex6(v)) return false;
    }
  }
  return Object.keys(obj).every(k => k === 'dark' || k === 'light');
};

export default function SyntaxSheet({ settings, onChange, onClose }) {
  const [mode, setMode] = useState(settings.theme === 'light' ? 'light' : 'dark');
  const [scope, setScope] = useState('all');
  const [view, setView] = useState(null); // null | 'export' | 'import'
  const [json, setJson] = useState('');
  const [message, setMessage] = useState('');

  const syntax = settings.syntax || {};
  const modeCustom = syntax[mode] || {};
  const langCustom = scope === 'all' ? {} : (modeCustom.languages?.[scope] || {});

  const colorOf = (key) => (scope === 'all'
    ? baseColor(mode, key, syntax)
    : tokenColor(mode, scope, key, syntax));
  const isCustom = (key) => (scope === 'all'
    ? modeCustom[key] !== undefined
    : langCustom[key] !== undefined);

  const saveMode = (nextModeObj) => onChange('syntax', { ...syntax, [mode]: nextModeObj });

  const setColor = (key, hex) => {
    if (scope === 'all') {
      saveMode({ ...modeCustom, [key]: hex });
    } else {
      saveMode({
        ...modeCustom,
        languages: { ...(modeCustom.languages || {}), [scope]: { ...langCustom, [key]: hex } },
      });
    }
  };

  const resetKey = (key) => {
    if (scope === 'all') {
      const next = { ...modeCustom };
      delete next[key];
      saveMode(next);
    } else {
      const next = { ...langCustom };
      delete next[key];
      saveMode({ ...modeCustom, languages: { ...(modeCustom.languages || {}), [scope]: next } });
    }
  };

  const resetScope = () => {
    if (scope === 'all') {
      // Keep language colours, clear only the all-languages ones.
      saveMode({ languages: modeCustom.languages || {} });
    } else {
      const languages = { ...(modeCustom.languages || {}) };
      delete languages[scope];
      saveMode({ ...modeCustom, languages });
    }
    setMessage('Reset done');
  };

  const exportJson = () => {
    setJson(JSON.stringify(syntax, null, 2));
    setView('export');
    setMessage('');
  };

  const importJson = () => {
    try {
      const parsed = JSON.parse(json);
      if (!isValidSyntax(parsed)) {
        setMessage('Colours must be 6-digit hex codes like 7EE787.');
        return;
      }
      onChange('syntax', parsed);
      setMessage('Colours imported');
      setView(null);
    } catch {
      setMessage('This is not valid JSON.');
    }
  };

  const copyJson = async () => {
    const ok = await copyText(json);
    setMessage(ok ? 'Copied' : 'Copy failed. Select the text and copy it manually.');
  };

  const sampleColor = (key) => `#${colorOf(key)}`;

  return (
    <Sheet
      title="Syntax colours"
      subtitle="Changes apply straight away"
      onClose={onClose}
    >
      <section className="settings-group">
        <div className="syntax-controls">
          <div className="segmented">
            {['dark', 'light'].map(m => (
              <button key={m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
                {m === 'dark' ? 'Dark' : 'Light'}
              </button>
            ))}
          </div>
          <select value={scope} onChange={(e) => setScope(e.target.value)} aria-label="Language">
            <option value="all">All languages</option>
            {SUPPORTED_LANGUAGES.map(l => (
              <option key={l} value={l}>{getLangMeta(l).label}</option>
            ))}
          </select>
        </div>
        <p className="hint">
          {scope === 'all'
            ? 'These colours apply to every language, unless a language has its own colour.'
            : `These colours apply only to ${getLangMeta(scope).label}. Other languages are not changed.`}
        </p>
      </section>

      <section className="settings-group">
        <h3>Preview</h3>
        <pre className="syntax-sample" style={{
          background: `#${baseColor(mode, 'bg', syntax)}`,
          color: `#${baseColor(mode, 'text', syntax)}`,
        }}>
          {SAMPLE.map(([key, text], i) => (
            <span key={i} style={{ color: sampleColor(key), fontStyle: key === 'comment' ? 'italic' : 'normal' }}>{text}</span>
          ))}
        </pre>
      </section>

      <section className="settings-group">
        <h3>Code colours</h3>
        {SYNTAX_TOKENS.map(t => (
          <div key={t.key} className="color-row">
            <span className="color-label">{t.label}</span>
            <div className="color-controls">
              <input
                type="color"
                className="color-input"
                value={sampleColor(t.key)}
                onChange={(e) => setColor(t.key, e.target.value.slice(1).toUpperCase())}
                aria-label={t.label}
              />
              <span className="color-hex">#{colorOf(t.key)}</span>
              {isCustom(t.key) && (
                <button className="mini-btn" onClick={() => resetKey(t.key)} aria-label={`Reset ${t.label}`}>Reset</button>
              )}
            </div>
          </div>
        ))}
      </section>

      {scope === 'all' && (
        <section className="settings-group">
          <h3>Editor colours</h3>
          {EDITOR_COLORS.map(t => (
            <div key={t.key} className="color-row">
              <span className="color-label">{t.label}</span>
              <div className="color-controls">
                <input
                  type="color"
                  className="color-input"
                  value={`#${baseColor(mode, t.key, syntax)}`}
                  onChange={(e) => setColor(t.key, e.target.value.slice(1).toUpperCase())}
                  aria-label={t.label}
                />
                <span className="color-hex">#{baseColor(mode, t.key, syntax)}</span>
                {modeCustom[t.key] !== undefined && (
                  <button className="mini-btn" onClick={() => resetKey(t.key)} aria-label={`Reset ${t.label}`}>Reset</button>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="settings-group">
        <h3>Backup</h3>
        <div className="action-row">
          <button className="btn" onClick={resetScope}>
            {scope === 'all' ? 'Reset all-language colours' : `Reset ${getLangMeta(scope).label} colours`}
          </button>
          <button className="btn" onClick={exportJson}>Export</button>
          <button className="btn" onClick={() => { setView('import'); setJson(''); setMessage(''); }}>Import</button>
        </div>
        {view && (
          <>
            <textarea
              className="json-box"
              value={json}
              readOnly={view === 'export'}
              onChange={(e) => setJson(e.target.value)}
              placeholder="Paste colour JSON here"
              spellCheck={false}
            />
            <div className="action-row">
              {view === 'export' && <button className="btn" onClick={copyJson}>Copy</button>}
              {view === 'import' && <button className="btn primary" onClick={importJson}>Apply</button>}
            </div>
          </>
        )}
        {message && <p className="hint" role="status">{message}</p>}
      </section>
    </Sheet>
  );
}
