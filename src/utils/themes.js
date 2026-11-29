const makeRules = (p) => [
  // বেস ও কমন
  { token: '', foreground: p.text },
  { token: 'comment', foreground: p.comment, fontStyle: 'italic' },
  { token: 'comment.doc', foreground: p.comment, fontStyle: 'italic' },
  
  // কীওয়ার্ড (import, const, let, return, if, else)
  { token: 'keyword', foreground: p.keyword },
  { token: 'keyword.control', foreground: p.keyword },
  { token: 'keyword.operator', foreground: p.text },
  { token: 'keyword.package', foreground: p.keyword },
  { token: 'keyword.modifier', foreground: p.keyword },
  
  // স্ট্রিং (যেমন: 'jszip', "hello")
  { token: 'string', foreground: p.string },
  { token: 'string.escape', foreground: p.number },
  
  // নাম্বার
  { token: 'number', foreground: p.number },
  { token: 'number.float', foreground: p.number },
  { token: 'number.hex', foreground: p.number },
  { token: 'regexp', foreground: p.string },
  { token: 'constant', foreground: p.number },
  
  // ফাংশন (যেমন: useState, handleSave)
  { token: 'function', foreground: p.function },
  
  // ভেরিয়েবল (যেমন: App, theme, fontSize)
  { token: 'variable', foreground: p.variable },
  { token: 'variable.predefined', foreground: p.variable },
  { token: 'variable.name', foreground: p.variable },
  { token: 'identifier', foreground: p.variable },
  
  // টাইপ, ক্লাস ও অ্যাট্রিবিউট
  { token: 'type', foreground: p.type },
  { token: 'type.identifier', foreground: p.type },
  { token: 'type.primitive', foreground: p.type },
  { token: 'class', foreground: p.type },
  { token: 'annotation', foreground: p.function },
  
  // ডিলিমিটার, ব্র্যাকেট ও অপারেটর
  { token: 'delimiter', foreground: p.text },
  { token: 'delimiter.bracket', foreground: p.text },
  { token: 'delimiter.parenthesis', foreground: p.text },
  { token: 'operator', foreground: p.text },
  
  // HTML/JSX ট্যাগ
  { token: 'tag', foreground: p.keyword },
  { token: 'attribute.name', foreground: p.variable },
  { token: 'attribute.value', foreground: p.string },
  { token: 'metatag.jsx', foreground: p.keyword },
  { token: 'tag.jsx', foreground: p.keyword },
  { token: 'attribute.name.jsx', foreground: p.variable },
  { token: 'attribute.value.jsx', foreground: p.string },
];

export const THEME_OPTIONS = [
  { id: 'tech-dark', label: 'Tech Dark', light: false },
  { id: 'midnight-luxe', label: 'Midnight Luxe', light: false },
  { id: 'vs-light', label: 'Light', light: true },
  { id: 'pearl-ivory', label: 'Pearl Ivory', light: true },
];

export const MONACO_THEMES = {
  'tech-dark': {
    base: 'vs-dark',
    inherit: true,
    rules: makeRules({
      text: 'D4D4D4', 
      comment: '6A9955', 
      keyword: 'C586C0', 
      string: 'CE9178',  
      number: 'B5CEA8',  
      function: 'DCDCAA', 
      variable: '9CDCFE', 
      type: '4EC9B0',     
    }),
    colors: {
      'editor.background': '#1E1E1E',
      'editor.foreground': '#D4D4D4',
      'editorLineNumber.foreground': '#858585',
      'editorLineNumber.activeForeground': '#C6C6C6',
      'editorCursor.foreground': '#AEAFAD',
      'editor.selectionBackground': '#264F78',
      'editor.inactiveSelectionBackground': '#3A3D41',
      'editor.lineHighlightBackground': '#2A2D2E',
      'editor.lineHighlightBorder': '#282828',
      'editorIndentGuide.background': '#404040',
      'editorIndentGuide.activeBackground': '#707070',
      'editorBracketMatch.background': '#0064001a',
      'editorBracketMatch.border': '#888888',
    },
  },
  
  'midnight-luxe': {
    base: 'vs-dark',
    inherit: true,
    rules: makeRules({
      text: 'C0CAF5', 
      comment: '565F89', 
      keyword: 'BB9AF7', 
      string: '9ECE6A',  
      number: 'FF9E64',  
      function: '7AA2F7', 
      variable: 'C0CAF5', 
      type: '2AC3DE',     
    }),
    colors: {
      'editor.background': '#1A1B26',
      'editorGutter.background': '#16161E',
      'editor.foreground': '#C0CAF5',
      'editor.lineHighlightBackground': '#24283B',
      'editor.lineHighlightBorder': '#24283B00',
      'editor.selectionBackground': '#364A82',
      'editor.inactiveSelectionBackground': '#2E3C64',
      'editorCursor.foreground': '#C0CAF5',
      'editorLineNumber.foreground': '#3B4261',
      'editorLineNumber.activeForeground': '#7AA2F7',
      'editorIndentGuide.background': '#2A2E42',
      'editorIndentGuide.activeBackground': '#3B4261',
    },
  },
  
  'vs-light': {
    base: 'vs',
    inherit: true,
    rules: makeRules({
      text: '000000', 
      comment: '008000', 
      keyword: 'AF00DB', 
      string: 'A31515',  
      number: '098658',  
      function: '795E26', 
      variable: '001080', 
      type: '267F99',     
    }),
    colors: {
      'editor.background': '#FFFFFF',
      'editor.foreground': '#000000',
      'editorLineNumber.foreground': '#237893',
      'editorLineNumber.activeForeground': '#0B216F',
      'editorCursor.foreground': '#000000',
      'editor.selectionBackground': '#ADD6FF',
      'editor.inactiveSelectionBackground': '#E5EBF1',
      'editor.lineHighlightBackground': '#F3F3F3',
      'editor.lineHighlightBorder': '#F3F3F3',
    },
  },
  
  'pearl-ivory': {
    base: 'vs',
    inherit: true,
    rules: makeRules({
      text: '2E3440', 
      comment: '7C8593', 
      keyword: '7C3AED', 
      string: '15803D',  
      number: 'C2410C',  
      function: '1D4ED8', 
      variable: '2E3440', 
      type: '136F63',     
    }),
    colors: {
      'editor.background': '#FAFAF7',
      'editorGutter.background': '#F0EFEA',
      'editor.foreground': '#2E3440',
      'editor.lineHighlightBackground': '#EEF2F8',
      'editor.lineHighlightBorder': '#EEF2F800',
      'editor.selectionBackground': '#D5E3F7',
      'editor.inactiveSelectionBackground': '#E4ECF7',
      'editorCursor.foreground': '#2E3440',
      'editorLineNumber.foreground': '#A3A8B3',
      'editorLineNumber.activeForeground': '#2E3440',
      'editorIndentGuide.background': '#E2E0D8',
      'editorIndentGuide.activeBackground': '#C9C6BA',
    },
  },
};

export const isLightTheme = (id) =>
  THEME_OPTIONS.find(t => t.id === id)?.light ?? false;