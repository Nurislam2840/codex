// Two UI themes. Each has its own syntax palette, so dark and light editors never
// share token colours. Each language can override some colours, so JavaScript,
// Python, HTML, CSS, Kotlin and others each get their own look.

export const THEMES = [
  { id: 'dark', label: 'Midnight', light: false },
  { id: 'light', label: 'Daylight', light: true },
];

export const isLightTheme = (id) => THEMES.find(t => t.id === id)?.light ?? false;

// Migrates the old theme ids ('tech-dark', 'vs-light') from earlier versions.
export const normalizeTheme = (id) => (id === 'light' || id === 'vs-light' ? 'light' : 'dark');

export const PALETTES = {
  dark: {
    bg: '0D1117', text: 'E6EDF3', caret: '7AA2F7', selection: '2F4A7A', activeLine: '161B22',
    lineNumber: '484F58', panel: '161B22', border: '30363D',
    comment: '7D8590', keyword: 'FF7B72', string: 'A5D6FF', number: 'FFA657',
    function: 'D2A8FF', type: '7EE787', variable: 'E6EDF3', tag: '7EE787',
    attributeName: 'FFA657', attributeValue: 'A5D6FF', atom: '79C0FF', regexp: '7EE787',
    meta: 'D2A8FF', propertyName: '79C0FF', className: 'FF7B72', operator: 'E6EDF3',
    languages: {
      javascript: { keyword: 'FF7B72', function: 'D2A8FF', string: 'A5D6FF' },
      typescript: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      html: { tag: '7EE787', attributeName: 'FFA657', attributeValue: 'A5D6FF' },
      css: { propertyName: '79C0FF', className: 'FF7B72', number: 'FFA657', keyword: 'D2A8FF' },
      python: { keyword: 'FF7B72', function: 'D2A8FF', type: 'FFA657' },
      java: { keyword: 'FFA657', type: '7EE787', meta: 'D2A8FF' },
      kotlin: { keyword: 'C792EA', type: '4EC9B0', function: 'DCDCAA', meta: 'FFA657' },
      csharp: { keyword: 'C792EA', type: '4EC9B0', function: 'DCDCAA' },
      c: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      cpp: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      go: { keyword: '79C0FF', type: '56D4DD', function: 'D2A8FF' },
      rust: { keyword: 'FFA657', type: '7EE787', function: 'D2A8FF' },
      php: { keyword: 'C792EA', variable: 'FFA657', function: '79C0FF' },
      json: { propertyName: '79C0FF', string: 'A5D6FF', keyword: 'FF7B72' },
      markdown: { tag: 'FF7B72', keyword: 'FF7B72', string: 'A5D6FF' },
      sql: { keyword: 'FF7B72', function: 'D2A8FF', string: 'A5D6FF' },
    },
  },
  light: {
    bg: 'FFFFFF', text: '1F2328', caret: '3D5AFE', selection: 'B6D4FE', activeLine: 'F6F8FA',
    lineNumber: '8C959F', panel: 'F6F8FA', border: 'D0D7DE',
    comment: '6E7781', keyword: 'CF222E', string: '0A3069', number: '0550AE',
    function: '8250DF', type: '116329', variable: '24292F', tag: '116329',
    attributeName: '953800', attributeValue: '0A3069', atom: '0550AE', regexp: '0A3069',
    meta: '8250DF', propertyName: '0550AE', className: 'CF222E', operator: '1F2328',
    languages: {
      javascript: { keyword: 'CF222E', function: '8250DF', string: '0A3069' },
      typescript: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      html: { tag: '116329', attributeName: '953800', attributeValue: '0A3069' },
      css: { propertyName: '0550AE', className: 'CF222E', number: '953800', keyword: '8250DF' },
      python: { keyword: 'CF222E', function: '8250DF', type: '953800' },
      java: { keyword: 'B35900', type: '116329', meta: '8250DF' },
      kotlin: { keyword: '7B3FBF', type: '0A7E8C', function: '795E26', meta: 'B35900' },
      csharp: { keyword: '8250DF', type: '0A7E8C', function: '795E26' },
      c: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      cpp: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      go: { keyword: '0550AE', type: '0A7E8C', function: '8250DF' },
      rust: { keyword: 'B35900', type: '116329', function: '8250DF' },
      php: { keyword: '8250DF', variable: '953800', function: '0550AE' },
      json: { propertyName: '0550AE', string: '0A3069', keyword: 'CF222E' },
      markdown: { tag: 'CF222E', keyword: 'CF222E', string: '0A3069' },
      sql: { keyword: 'CF222E', function: '8250DF', string: '0A3069' },
    },
  },
};