export const getFileIcon = (name) => {
  const n = (name || '').toLowerCase();
  if (n.endsWith('.html') || n.endsWith('.htm')) return '🟧';
  if (n.endsWith('.css')) return '🟦';
  if (n.endsWith('.js') || n.endsWith('.jsx')) return '🟨';
  if (n.endsWith('.ts') || n.endsWith('.tsx')) return '🔷';
  if (n.endsWith('.json')) return '🟩';
  if (n.endsWith('.py')) return '🐍';
  if (n.endsWith('.java')) return '☕';
  if (n.endsWith('.md')) return '📘';
  if (n.endsWith('.txt')) return '📄';
  return '📄';
};

const LANG_MAP = {
  js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript',
  html: 'html', htm: 'html', css: 'css', scss: 'scss', less: 'less',
  py: 'python', java: 'java', c: 'c', cpp: 'cpp', cs: 'csharp',
  php: 'php', rb: 'ruby', go: 'go', rs: 'rust', swift: 'swift',
  kt: 'kotlin', sql: 'sql', sh: 'shell', bash: 'shell', ps1: 'powershell',
  json: 'json', xml: 'xml', yaml: 'yaml', yml: 'yaml', md: 'markdown',
  dockerfile: 'dockerfile', r: 'r', lua: 'lua', dart: 'dart', scala: 'scala',
  pl: 'perl', asm: 'assembly', bat: 'bat', graphql: 'graphql',
  vue: 'html', svelte: 'html', txt: 'plaintext',
};

export const getLanguage = (name) => {
  const ext = (name || '').split('.').pop().toLowerCase();
  return LANG_MAP[ext] || 'plaintext';
};

export const ACCEPTED_EXTENSIONS = Object.keys(LANG_MAP)
  .map(e => '.' + e)
  .join(',');