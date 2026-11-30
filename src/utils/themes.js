const makeRules = (p) => [
  { token: '', foreground: p.text },
  { token: 'comment', foreground: p.comment, fontStyle: 'italic' },
  { token: 'comment.doc', foreground: p.comment, fontStyle: 'italic' },
  { token: 'keyword', foreground: p.keyword },
  { token: 'keyword.control', foreground: p.keyword },
  { token: 'keyword.operator', foreground: p.text },
  { token: 'keyword.package', foreground: p.keyword },
  { token: 'keyword.modifier', foreground: p.keyword },
  { token: 'string', foreground: p.string },
  { token: 'string.escape', foreground: p.number },
  { token: 'number', foreground: p.number },
  { token: 'number.float', foreground: p.number },
  { token: 'number.hex', foreground: p.number },
  { token: 'regexp', foreground: p.string },
  { token: 'constant', foreground: p.number },
  { token: 'function', foreground: p.function },
  { token: 'variable', foreground: p.variable },
  { token: 'variable.predefined', foreground: p.variable },
  { token: 'variable.name', foreground: p.variable },
  { token: 'identifier', foreground: p.variable },
  { token: 'type', foreground: p.type },
  { token: 'type.identifier', foreground: p.type },
  { token: 'type.primitive', foreground: p.type },
  { token: 'class', foreground: p.type },
  { token: 'annotation', foreground: p.function },
  { token: 'delimiter', foreground: p.text },
  { token: 'delimiter.bracket', foreground: p.text },
  { token: 'delimiter.parenthesis', foreground: p.text },
  { token: 'operator', foreground: p.text },
  { token: 'tag', foreground: p.keyword },
  { token: 'attribute.name', foreground: p.variable },
  { token: 'attribute.value', foreground: p.string },
];

export const THEME_OPTIONS = [
  { id: 'tech-dark', label: 'Premium Dark', light: false },
  { id: 'vs-light', label: 'Premium Light', light: true },
];

export const MONACO_THEMES = {
  'tech-dark': {
    base: 'vs-dark',
    inherit: true,
    rules: makeRules({
      text: 'E6EDF3', comment: '8B949E', keyword: 'FF7B72', string: 'A5D6FF',
      number: '79C0FF', function: 'D2A8FF', variable: 'E6EDF3', type: '7EE787',
    }),
    colors: {
      'editor.background': '#0D1117',
      'editor.foreground': '#E6EDF3',
      'editorLineNumber.foreground': '#484F58',
      'editorLineNumber.activeForeground': '#E6EDF3',
      'editorCursor.foreground': '#58A6FF',
      'editor.selectionBackground': '#264F78',
      'editor.lineHighlightBackground': '#161B22',
    },
  },
  'vs-light': {
    base: 'vs',
    inherit: true,
    rules: makeRules({
      text: '24292F', comment: '6E7781', keyword: 'CF222E', string: '0A3069',
      number: '0550AE', function: '8250DF', variable: '24292F', type: '116329',
    }),
    colors: {
      'editor.background': '#FFFFFF',
      'editor.foreground': '#24292F',
      'editorLineNumber.foreground': '#8C959F',
      'editorLineNumber.activeForeground': '#24292F',
      'editorCursor.foreground': '#0969DA',
      'editor.selectionBackground': '#B6D4FE',
      'editor.lineHighlightBackground': '#F6F8FA',
    },
  },
};

export const isLightTheme = (id) => THEME_OPTIONS.find(t => t.id === id)?.light ?? false;