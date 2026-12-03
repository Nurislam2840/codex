// Two UI themes. Each has its own syntax palette, so dark and light
// editors never share token colours. Each language also gets its own
// keyword / function / type colours on top of the shared base palette.

export const THEMES = [
  { id: 'dark', label: 'Midnight', light: false, monaco: 'codex-dark' },
  { id: 'light', label: 'Daylight', light: true, monaco: 'codex-light' },
];

export const isLightTheme = (id) => THEMES.find(t => t.id === id)?.light ?? false;

// Migrates the old theme ids ('tech-dark', 'vs-light') from earlier versions.
export const normalizeTheme = (id) => (id === 'light' || id === 'vs-light' ? 'light' : 'dark');

// Monaco tokens end with a language postfix, e.g. "keyword.js". Language
// overrides are written against that postfix.
const MONACO_POSTFIX = {
  javascript: 'js', typescript: 'ts', html: 'html', css: 'css', python: 'python',
  java: 'java', csharp: 'cs', go: 'go', rust: 'rust', php: 'php', json: 'json',
  markdown: 'md', sql: 'sql', kotlin: 'kotlin',
};

const PALETTES = {
  dark: {
    base: 'vs-dark',
    text: 'E6EDF3', comment: '7D8590', keyword: 'FF7B72', string: 'A5D6FF',
    number: 'FFA657', function: 'D2A8FF', type: '7EE787', variable: 'E6EDF3',
    tag: '7EE787', attribute: 'FFA657', constant: '79C0FF', regexp: '7EE787',
    colors: {
      'editor.background': '#0D1117',
      'editor.foreground': '#E6EDF3',
      'editorLineNumber.foreground': '#484F58',
      'editorLineNumber.activeForeground': '#E6EDF3',
      'editorCursor.foreground': '#7AA2F7',
      'editor.selectionBackground': '#2F4A7A',
      'editor.inactiveSelectionBackground': '#2F4A7A66',
      'editor.lineHighlightBackground': '#161B22',
      'editorIndentGuide.background1': '#21262D',
      'editorIndentGuide.activeBackground1': '#30363D',
      'editorWidget.background': '#161B22',
      'editorWidget.border': '#30363D',
      'editorSuggestWidget.background': '#161B22',
      'editorSuggestWidget.border': '#30363D',
      'editorSuggestWidget.selectedBackground': '#21262D',
      'editorGutter.background': '#0D1117',
      'scrollbarSlider.background': '#30363D88',
      'editorBracketHighlight.foreground1': '#FFD479',
      'editorBracketHighlight.foreground2': '#D2A8FF',
      'editorBracketHighlight.foreground3': '#79C0FF',
      'editorBracketHighlight.foreground4': '#FFA657',
      'editorBracketHighlight.foreground5': '#7EE787',
      'editorBracketHighlight.foreground6': '#FF7B72',
    },
    languages: {
      javascript: { keyword: 'FF7B72', function: 'D2A8FF', string: 'A5D6FF' },
      typescript: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      html: { tag: '7EE787', 'attribute.name': 'FFA657', 'attribute.value': 'A5D6FF' },
      css: { 'attribute.name': '79C0FF', tag: 'FF7B72', number: 'FFA657', keyword: 'D2A8FF' },
      python: { keyword: 'FF7B72', function: 'D2A8FF', type: 'FFA657' },
      java: { keyword: 'FFA657', 'keyword.control': 'FF7B72', type: '7EE787', annotation: 'D2A8FF' },
      csharp: { keyword: 'C792EA', type: '4EC9B0', function: 'DCDCAA' },
      go: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      rust: { keyword: 'FFA657', type: '7EE787', function: 'D2A8FF' },
      php: { keyword: 'C792EA', variable: 'FFA657', function: '79C0FF' },
      json: { 'string.key': '79C0FF', string: 'A5D6FF', keyword: 'FF7B72' },
      markdown: { tag: 'FF7B72', keyword: 'FF7B72', string: 'A5D6FF' },
      sql: { keyword: 'FF7B72', function: 'D2A8FF', string: 'A5D6FF' },
      kotlin: { keyword: 'C792EA', type: '4EC9B0', function: 'DCDCAA', annotation: 'FFA657' },
    },
  },
  light: {
    base: 'vs',
    text: '1F2328', comment: '6E7781', keyword: 'CF222E', string: '0A3069',
    number: '0550AE', function: '8250DF', type: '116329', variable: '24292F',
    tag: '116329', attribute: '953800', constant: '0550AE', regexp: '0A3069',
    colors: {
      'editor.background': '#FFFFFF',
      'editor.foreground': '#1F2328',
      'editorLineNumber.foreground': '#8C959F',
      'editorLineNumber.activeForeground': '#1F2328',
      'editorCursor.foreground': '#3D5AFE',
      'editor.selectionBackground': '#B6D4FE',
      'editor.inactiveSelectionBackground': '#B6D4FE66',
      'editor.lineHighlightBackground': '#F6F8FA',
      'editorIndentGuide.background1': '#EEF1F4',
      'editorIndentGuide.activeBackground1': '#D0D7DE',
      'editorWidget.background': '#FFFFFF',
      'editorWidget.border': '#D0D7DE',
      'editorSuggestWidget.background': '#FFFFFF',
      'editorSuggestWidget.border': '#D0D7DE',
      'editorSuggestWidget.selectedBackground': '#EEF2FF',
      'editorGutter.background': '#FFFFFF',
      'scrollbarSlider.background': '#D0D7DE88',
      'editorBracketHighlight.foreground1': '#0550AE',
      'editorBracketHighlight.foreground2': '#8250DF',
      'editorBracketHighlight.foreground3': '#0A7E8C',
      'editorBracketHighlight.foreground4': '#953800',
      'editorBracketHighlight.foreground5': '#116329',
      'editorBracketHighlight.foreground6': '#CF222E',
    },
    languages: {
      javascript: { keyword: 'CF222E', function: '8250DF', string: '0A3069' },
      typescript: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      html: { tag: '116329', 'attribute.name': '953800', 'attribute.value': '0A3069' },
      css: { 'attribute.name': '0550AE', tag: 'CF222E', number: '953800', keyword: '8250DF' },
      python: { keyword: 'CF222E', function: '8250DF', type: '953800' },
      java: { keyword: 'B35900', 'keyword.control': 'CF222E', type: '116329', annotation: '8250DF' },
      csharp: { keyword: '8250DF', type: '0A7E8C', function: '795E26' },
      go: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      rust: { keyword: 'B35900', type: '116329', function: '8250DF' },
      php: { keyword: '8250DF', variable: '953800', function: '0550AE' },
      json: { 'string.key': '0550AE', string: '0A3069', keyword: 'CF222E' },
      markdown: { tag: 'CF222E', keyword: 'CF222E', string: '0A3069' },
      sql: { keyword: 'CF222E', function: '8250DF', string: '0A3069' },
      kotlin: { keyword: '7B3FBF', type: '0A7E8C', function: '795E26', annotation: 'B35900' },
    },
  },
};

const baseRules = (p) => [
  { token: '', foreground: p.text },
  { token: 'comment', foreground: p.comment, fontStyle: 'italic' },
  { token: 'keyword', foreground: p.keyword },
  { token: 'string', foreground: p.string },
  { token: 'number', foreground: p.number },
  { token: 'constant', foreground: p.constant },
  { token: 'function', foreground: p.function },
  { token: 'variable', foreground: p.variable },
  { token: 'type', foreground: p.type },
  { token: 'tag', foreground: p.tag },
  { token: 'attribute.name', foreground: p.attribute },
  { token: 'attribute.value', foreground: p.string },
  { token: 'attribute.value.number', foreground: p.number },
  { token: 'attribute.value.unit', foreground: p.number },
  { token: 'attribute.value.hex', foreground: p.constant },
  { token: 'tag.class', foreground: p.tag },
  { token: 'tag.id', foreground: p.function },
  { token: 'metatag', foreground: p.keyword },
  { token: 'string.escape', foreground: p.number },
  { token: 'regexp', foreground: p.regexp },
  { token: 'annotation', foreground: p.function },
  { token: 'delimiter', foreground: p.text },
  { token: 'operator', foreground: p.text },
];

export const buildMonacoTheme = (mode) => {
  const p = PALETTES[mode] || PALETTES.dark;
  const langRules = Object.entries(p.languages).flatMap(([lang, overrides]) => {
    const post = MONACO_POSTFIX[lang];
    if (!post) return [];
    return Object.entries(overrides).map(([token, fg]) => ({
      token: `${token}.${post}`,
      foreground: fg,
    }));
  });
  return {
    base: p.base,
    inherit: true,
    rules: [...baseRules(p), ...langRules],
    colors: p.colors,
  };
};