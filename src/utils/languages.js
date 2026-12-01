const LANG_MAP = {
  js: 'javascript', jsx: 'javascript', mjs: 'javascript', cjs: 'javascript',
  ts: 'typescript', tsx: 'typescript',
  html: 'html', htm: 'html', css: 'css', scss: 'scss', less: 'less',
  py: 'python', java: 'java', c: 'c', cpp: 'cpp', h: 'c', cs: 'csharp',
  php: 'php', rb: 'ruby', go: 'go', rs: 'rust', swift: 'swift',
  kt: 'kotlin', sql: 'sql', sh: 'shell', bash: 'shell', ps1: 'powershell',
  json: 'json', xml: 'xml', yaml: 'yaml', yml: 'yaml', md: 'markdown',
  dockerfile: 'dockerfile', r: 'r', lua: 'lua', dart: 'dart', scala: 'scala',
  pl: 'perl', bat: 'bat', graphql: 'graphql', vue: 'html', svelte: 'html', txt: 'plaintext',
};

// Each language gets its own badge colour in the explorer, tabs and status bar.
export const LANG_META = {
  javascript: { label: 'JavaScript', short: 'JS', color: '#E9C93C' },
  typescript: { label: 'TypeScript', short: 'TS', color: '#4C8BF5' },
  html: { label: 'HTML', short: 'HT', color: '#E8612C' },
  css: { label: 'CSS', short: 'CS', color: '#2D74DA' },
  scss: { label: 'SCSS', short: 'SC', color: '#C6538C' },
  less: { label: 'Less', short: 'LE', color: '#1D365D' },
  json: { label: 'JSON', short: '{}', color: '#9AA5B1' },
  python: { label: 'Python', short: 'PY', color: '#4B8BBE' },
  java: { label: 'Java', short: 'JV', color: '#E76F00' },
  c: { label: 'C', short: 'C', color: '#5C6BC0' },
  cpp: { label: 'C++', short: 'C+', color: '#00599C' },
  csharp: { label: 'C#', short: 'C#', color: '#9B4F96' },
  go: { label: 'Go', short: 'GO', color: '#00ADD8' },
  rust: { label: 'Rust', short: 'RS', color: '#DEA584' },
  php: { label: 'PHP', short: 'PH', color: '#777BB4' },
  ruby: { label: 'Ruby', short: 'RB', color: '#CC342D' },
  sql: { label: 'SQL', short: 'SQ', color: '#E38C00' },
  shell: { label: 'Shell', short: 'SH', color: '#4EAA25' },
  markdown: { label: 'Markdown', short: 'MD', color: '#519ABA' },
  yaml: { label: 'YAML', short: 'YM', color: '#CB171E' },
  xml: { label: 'XML', short: 'XM', color: '#E37933' },
  kotlin: { label: 'Kotlin', short: 'KT', color: '#7F52FF' },
  swift: { label: 'Swift', short: 'SW', color: '#FA7343' },
  plaintext: { label: 'Plain Text', short: 'TX', color: '#8B949E' },
};

export const getLangMeta = (lang) =>
  LANG_META[lang] || { label: lang ? lang : 'Plain Text', short: 'TX', color: '#8B949E' };

export const getLanguage = (name) => {
  const ext = (name || '').split('.').pop().toLowerCase();
  return LANG_MAP[ext] || 'plaintext';
};

export const ACCEPTED_EXTENSIONS = Object.keys(LANG_MAP).map(e => '.' + e).join(',');