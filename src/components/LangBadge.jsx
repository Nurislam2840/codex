import React from 'react';
import { getLangMeta } from '../utils/languages';

export default function LangBadge({ language, size = 22 }) {
  const meta = getLangMeta(language);
  return (
    <span
      className="lang-badge"
      style={{ '--badge': meta.color, width: size, height: size, fontSize: Math.round(size * 0.4) }}
      aria-hidden="true"
    >
      {meta.short}
    </span>
  );
}