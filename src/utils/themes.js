const makeRules = (p) => [
  // বেস ও কমন
  { token: '', foreground: p.text },
  { token: 'comment', foreground: p.comment, fontStyle: 'italic' },
  { token: 'comment.doc', foreground: p.comment, fontStyle: 'italic' },
  
  // কীওয়ার্ড (import, const, return)
  { token: 'keyword', foreground: p.keyword },
  { token: 'keyword.control', foreground: p.keyword },
  { token: 'keyword.operator', foreground: p.text },
  { token: 'keyword.package', foreground: p.keyword },
  { token: 'keyword.modifier', foreground: p.keyword },
  
  // স্ট্রিং
  { token: 'string', foreground: p.string },
  { token: 'string.escape', foreground: p.number },
  
  // নাম্বার
  { token: 'number', foreground: p.number },
  { token: 'number.float', foreground: p.number },
  { token: 'number.hex', foreground: p.number },
  { token: 'regexp', foreground: p.string },
  { token: 'constant', foreground: p.number },
  
  // ফাংশন
  { token: 'function', foreground: p.function },
  
  // ভেরিয়েবল
  { token: 'variable', foreground: p.variable },
  { token: 'variable.predefined', foreground: p.variable },
  { token: 'variable.name', foreground: p.variable },
  { token: 'identifier', foreground: p.variable },
  
  // টাইপ ও ক্লাস
  { token: 'type', foreground: p.type },
  { token: 'type.identifier', foreground: p.type },
  { token: 'type.primitive', foreground: p.type },
  { token: 'class', foreground: p.type },
  { token: 'annotation', foreground: p.function },
  
  // ব্র্যাকেট ও অপারেটর
  { token: 'delimiter', foreground: p.text },
  { token: 'delimiter.bracket', foreground: p.text },
  { token: 'delimiter.parenthesis', foreground: p.text },
  { token: 'operator', foreground: p.text },
  
  // JSX ট্যাগ
  { token: 'tag', foreground: p.keyword },
  { token: 'attribute.name', foreground: p.variable },
  { token: 'attribute.value', foreground: p.string },
];

export const THEME_OPTIONS = [
  { id: 'tech-dark', label: 'Premium Dark', light: false },
  { id: 'pearl-ivory', label: 'Soft Light', light: true },
];

export const MONACO_THEMES = {
  'tech-dark': {
    base: 'vs-dark',
    inherit: true,
    rules: makeRules({
      text: 'E6EDF3',       // মূল টেক্সট: উজ্জ্বল ধূসর-সাদা
      comment: '8B949E',    // কমেন্ট: সফট ধূসর
      keyword: 'FF7B72',    // কীওয়ার্ড: সফট কমলা-লাল
      string: 'A5D6FF',     // স্ট্রিং: হালকা নীল
      number: '79C0FF',     // নাম্বার: উজ্জ্বল নীল
      function: 'D2A8FF',   // ফাংশন: হালকা বেগুনি
      variable: 'E6EDF3',   // ভেরিয়েবল: উজ্জ্বল সাদা
      type: '7EE787',       // টাইপ/ক্লাস: সফট সবুজ
    }),
    colors: {
      'editor.background': '#0D1117', // গাঢ় প্রিমিয়াম ব্যাকগ্রাউন্ড
      'editor.foreground': '#E6EDF3',
      'editorLineNumber.foreground': '#484F58',
      'editorLineNumber.activeForeground': '#E6EDF3',
      'editorCursor.foreground': '#58A6FF',
      'editor.selectionBackground': '#264F78',
      'editor.inactiveSelectionBackground': '#1F2A3A',
      'editor.lineHighlightBackground': '#161B22',
      'editor.lineHighlightBorder': '#161B22',
      'editorIndentGuide.background': '#21262D',
      'editorIndentGuide.activeBackground': '#30363D',
      'editorBracketMatch.background': '#005F0000',
      'editorBracketMatch.border': '#58A6FF',
    },
  },
  
  'pearl-ivory': {
    base: 'vs',
    inherit: true,
    rules: makeRules({
      text: '24292F',       // মূল টেক্সট: গাঢ় ধূসর
      comment: '6E7781',    // কমেন্ট: মাঝারি ধূসর
      keyword: 'CF222E',    // কীওয়ার্ড: গাঢ় লাল
      string: '0A3069',     // স্ট্রিং: গাঢ় নীল
      number: '0550AE',     // নাম্বার: নীল
      function: '8250DF',   // ফাংশন: বেগুনি
      variable: '24292F',   // ভেরিয়েবল: গাঢ় কালো/ধূসর
      type: '116329',       // টাইপ/ক্লাস: সবুজ
    }),
    colors: {
      'editor.background': '#F6F8FA', // সফট লাইট ব্যাকগ্রাউন্ড
      'editor.foreground': '#24292F',
      'editorLineNumber.foreground': '#8C959F',
      'editorLineNumber.activeForeground': '#24292F',
      'editorCursor.foreground': '#0969DA',
      'editor.selectionBackground': '#B6D4FE',
      'editor.inactiveSelectionBackground': '#DDF4FF',
      'editor.lineHighlightBackground': '#EAEEF2',
      'editor.lineHighlightBorder': '#EAEEF2',
      'editorIndentGuide.background': '#D0D7DE',
      'editorIndentGuide.activeBackground': '#8C959F',
      'editorBracketMatch.background': '#E6FFEC',
      'editorBracketMatch.border': '#0969DA',
    },
  },
};

export const isLightTheme = (id) =>
  THEME_OPTIONS.find(t => t.id === id)?.light ?? false;