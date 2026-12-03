import React, { useEffect, useState } from 'react';
import Sheet from './Sheet';
import { SYNTAX_TOKENS, EDITOR_COLORS, baseColor, tokenColor, isHex6, tokensFor, normalizeHex } from '../utils/themes';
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
  if (!Object.keys(obj).every(k => k === 'dark' || k === 'light')) return false;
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
  return true;
};

// One colour row: colour picker, hex text box (type #000000 or #000), reset.
function ColorRow({ label, value, custom, onChange, onReset }) {
  const [draft, setDraft] = useState(`#${value}`);
  const [error, setError] = useState('');

  useEffect(() => { setDraft(`#${value}`); setError(''); }, [value]);

  const commit = (raw) => {
    const hex = normalizeHex(raw);
    if (!hex) { setError('Type a colour like #000000 or #000'); return; }
    setError('');
    onChange(hex);
  };

  return (
    <div className="color-row">
      <span className="color-label">{label}</span>
      <div className="color-controls">
        <input
          type="color"
          className="color-input"
          value={`#${value.toLowerCase()}`}
          onChange={(e) => commit(e.target.value)}
          aria-label={label}
        />
        <input
          type="text"
          className="hex-input"
          value={draft}
          maxLength={7}
          spellCheck={false}
          autoCapitalize="characters"
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => commit(draft)}
          onKeyDown={(e) => { if (e.key === 'Enter') commit(draft); }}
          aria-label={`${label} hex code`}
        />
        {custom && (
          <button className="mini-btn" onClick={onReset} aria-label={`Reset ${label}`}>Reset</button>
        )}
      </div>
      {error && <span className="hex-error" role="alert">{error}</span>}
    </div>
  );
}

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
        setMessage('Colours must be hex codes like #7EE787.');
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

  const rows = tokensFor(scope);

  return (
    <Sheet title="Syntax colours" subtitle="Changes apply straight away" onClose={onClose}>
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
            ? 'Shows every colour. These apply to all languages, unless a language has its own colour.'
            : `Shows only the ${getLangMeta(scope).label} colours. Other languages are not changed.`}
        </p>
      </section>

      <section className="settings-group">
        <h3>Preview</h3>
        <pre className="syntax-sample" style={{
          background: `#${baseColor(mode, 'bg', syntax)}`,
          color: `#${baseColor(mode, 'text', syntax)}`,
        }}>
          {SAMPLE.map(([key, text], i) => (
            <span key={i} style={{ color: `#${colorOf(key)}`, fontStyle: key === 'comment' ? 'italic' : 'normal' }}>{text}</span>
          ))}
        </pre>
      </section>

      <section className="settings-group">
        <h3>{scope === 'all' ? 'Code colours' : `${getLangMeta(scope).label} colours`}</h3>
        {rows.map(t => (
          <ColorRow
            key={`${scope}-${t.key}`}
            label={t.label}
            value={colorOf(t.key)}
            custom={isCustom(t.key)}
            onChange={(hex) => setColor(t.key, hex)}
            onReset={() => resetKey(t.key)}
          />
        ))}
      </section>

      {scope === 'all' && (
        <section className="settings-group">
          <h3>Editor colours</h3>
          {EDITOR_COLORS.map(t => (
            <ColorRow
              key={`editor-${t.key}`}
              label={t.label}
              value={baseColor(mode, t.key, syntax)}
              custom={modeCustom[t.key] !== undefined}
              onChange={(hex) => setColor(t.key, hex)}
              onReset={() => resetKey(t.key)}
            />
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
