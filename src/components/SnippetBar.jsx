import React, { useMemo } from 'react';
import { getSnippets } from '../utils/snippets';
import { getLangMeta } from '../utils/languages';
import { haptic } from '../utils/haptics';

export default function SnippetBar({ language, onInsert }) {
  const { syntax, symbols } = useMemo(() => getSnippets(language), [language]);
  const meta = getLangMeta(language);

  return (
    <div className="snippet-bar" role="toolbar" aria-label={`${meta.label} snippets`}
      // Keeps focus in the editor so the keyboard stays open while tapping.
      onPointerDown={(e) => e.preventDefault()}>
      <span className="snippet-lang" style={{ '--badge': meta.color }}>{meta.short}</span>
      {syntax.map(s => (
        <button key={s.label} className="snippet-chip" onClick={() => { haptic(); onInsert(s.text); }}>
          {s.label}
        </button>
      ))}
      {syntax.length > 0 && <span className="snippet-divider" />}
      {symbols.map(s => (
        <button key={s.label} className="snippet-chip symbol" onClick={() => { haptic(); onInsert(s.text); }}>
          {s.label}
        </button>
      ))}
    </div>
  );
}