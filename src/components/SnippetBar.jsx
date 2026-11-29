import React from 'react';

const SNIPPETS = ['()', '{}', '[]', '""', "''", ';', '=>', '${}', '/* */', '//', '<>', '</>'];

export default function SnippetBar({ onInsert }) {
  return (
    <div className="snippet-bar">
      {SNIPPETS.map(s => (
        <button key={s} onClick={() => onInsert(s)}>{s}</button>
      ))}
    </div>
  );
}