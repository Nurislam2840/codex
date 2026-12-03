// Language-aware snippets for the mobile snippet bar.
// "|" marks where the cursor lands after the snippet is inserted.

const SYMBOLS = [
  { label: '{ }', text: '{|}' },
  { label: '( )', text: '(|)' },
  { label: '[ ]', text: '[|]' },
  { label: '" "', text: '"|"' },
  { label: "' '", text: "'|'" },
  { label: ';', text: ';' },
  { label: '=', text: ' = ' },
  { label: '< >', text: '<|>' },
  { label: ':', text: ':' },
  { label: '/', text: '/' },
];

const JS = [
  { label: 'const', text: 'const | = ' },
  { label: 'let', text: 'let | = ' },
  { label: 'function', text: 'function |() {\n\n}' },
  { label: '() =>', text: '(|) => ' },
  { label: 'if', text: 'if (|) {\n\n}' },
  { label: 'for', text: 'for (let i = 0; i < |; i++) {\n\n}' },
  { label: 'console.log', text: 'console.log(|);' },
  { label: 'async', text: 'async function |() {\n\n}' },
  { label: 'await', text: 'await |' },
  { label: 'import', text: "import | from ''" },
  { label: 'export', text: 'export default |' },
  { label: 'return', text: 'return |;' },
  { label: '${ }', text: '${|}' },
  { label: '===', text: ' === ' },
  { label: 'querySelector', text: 'document.querySelector(|)' },
  { label: '//', text: '// |' },
];

const TS = [
  ...JS,
  { label: 'interface', text: 'interface | {\n\n}' },
  { label: 'type', text: 'type | = ' },
  { label: ': string', text: ': string' },
];

const HTML = [
  { label: '<div>', text: '<div>|</div>' },
  { label: '<p>', text: '<p>|</p>' },
  { label: '<span>', text: '<span>|</span>' },
  { label: '<a>', text: '<a href="|"></a>' },
  { label: '<img>', text: '<img src="|" alt="">' },
  { label: '<button>', text: '<button type="button">|</button>' },
  { label: '<input>', text: '<input type="text" name="|">' },
  { label: '<ul>', text: '<ul>\n  <li>|</li>\n</ul>' },
  { label: 'class=', text: 'class="|"' },
  { label: 'id=', text: 'id="|"' },
  { label: '<script>', text: '<script>\n|\n</script>' },
  { label: '<link>', text: '<link rel="stylesheet" href="|">' },
  { label: '<!-- -->', text: '<!-- | -->' },
];

const CSS = [
  { label: 'flex', text: 'display: flex;' },
  { label: 'grid', text: 'display: grid;' },
  { label: 'margin', text: 'margin: |;' },
  { label: 'padding', text: 'padding: |;' },
  { label: 'color', text: 'color: |;' },
  { label: 'background', text: 'background: |;' },
  { label: 'radius', text: 'border-radius: |;' },
  { label: 'px', text: '|px' },
  { label: '%', text: '|%' },
  { label: 'rgba()', text: 'rgba(|)' },
  { label: 'var()', text: 'var(--|)' },
  { label: '@media', text: '@media (max-width: |px) {\n\n}' },
  { label: ':hover', text: ':hover {\n  |\n}' },
  { label: '#id', text: '#|' },
  { label: '.class', text: '.|' },
];

const PYTHON = [
  { label: 'def', text: 'def |():\n    ' },
  { label: 'class', text: 'class |:\n    ' },
  { label: 'if', text: 'if |:\n    ' },
  { label: 'elif', text: 'elif |:\n    ' },
  { label: 'else', text: 'else:\n    ' },
  { label: 'for', text: 'for | in :\n    ' },
  { label: 'while', text: 'while |:\n    ' },
  { label: 'try', text: 'try:\n    |\nexcept Exception as e:\n    ' },
  { label: 'print', text: 'print(|)' },
  { label: 'import', text: 'import |' },
  { label: 'return', text: 'return |' },
  { label: 'self.', text: 'self.|' },
  { label: 'lambda', text: 'lambda |: ' },
  { label: 'f""', text: 'f"{|}"' },
  { label: '__main__', text: 'if __name__ == "__main__":\n    |' },
  { label: '#', text: '# |' },
];

const JAVA = [
  { label: 'public', text: 'public |' },
  { label: 'private', text: 'private |' },
  { label: 'class', text: 'public class | {\n\n}' },
  { label: 'void', text: 'void |() {\n\n}' },
  { label: 'main', text: 'public static void main(String[] args) {\n    |\n}' },
  { label: 'println', text: 'System.out.println(|);' },
  { label: 'new', text: 'new |()' },
  { label: 'if', text: 'if (|) {\n\n}' },
  { label: 'for', text: 'for (int i = 0; i < |; i++) {\n\n}' },
  { label: 'try', text: 'try {\n    |\n} catch (Exception e) {\n}' },
  { label: 'return', text: 'return |;' },
  { label: 'import', text: 'import |;' },
  { label: 'List<>', text: 'List<|>' },
  { label: 'String', text: 'String |' },
  { label: '->', text: ' -> ' },
];

const JSON_SNIPPETS = [
  { label: '"key"', text: '"|": ' },
  { label: 'true', text: 'true' },
  { label: 'false', text: 'false' },
  { label: 'null', text: 'null' },
];

const MARKDOWN = [
  { label: '#', text: '# |' },
  { label: '##', text: '## |' },
  { label: '-', text: '- |' },
  { label: '1.', text: '1. |' },
  { label: '- [ ]', text: '- [ ] |' },
  { label: '**b**', text: '**|**' },
  { label: '*i*', text: '*|*' },
  { label: '`code`', text: '`|`' },
  { label: '```', text: '```\n|\n```' },
  { label: 'link', text: '[|](https://)' },
  { label: 'image', text: '![|](https://)' },
  { label: '>', text: '> |' },
  { label: '---', text: '---\n' },
];

const KOTLIN = [
  { label: 'fun', text: 'fun |() {\n\n}' },
  { label: 'val', text: 'val | = ' },
  { label: 'var', text: 'var | = ' },
  { label: 'class', text: 'class | {\n\n}' },
  { label: 'data class', text: 'data class |(val ) ' },
  { label: 'object', text: 'object | {\n\n}' },
  { label: 'main', text: 'fun main() {\n    |\n}' },
  { label: 'println', text: 'println(|)' },
  { label: 'if', text: 'if (|) {\n\n}' },
  { label: 'when', text: 'when (|) {\n    \n}' },
  { label: 'for', text: 'for (i in 0 until |) {\n\n}' },
  { label: 'listOf', text: 'listOf(|)' },
  { label: 'mutableListOf', text: 'mutableListOf(|)' },
  { label: 'suspend', text: 'suspend fun |() {\n\n}' },
  { label: 'return', text: 'return |' },
  { label: 'import', text: 'import |' },
  { label: '${ }', text: '${|}' },
  { label: '?.', text: '?.|' },
  { label: '->', text: ' -> ' },
];

const BY_LANGUAGE = {
  javascript: JS,
  typescript: TS,
  html: HTML,
  css: CSS,
  scss: CSS,
  less: CSS,
  python: PYTHON,
  java: JAVA,
  json: JSON_SNIPPETS,
  markdown: MARKDOWN,
  kotlin: KOTLIN,
};

// Returns the snippets for the current file: syntax specific ones first, then common symbols.
export const getSnippets = (language) => ({
  syntax: BY_LANGUAGE[language] || [],
  symbols: SYMBOLS,
});

// Splits a template into the text to insert and the caret offset inside it.
export const parseSnippet = (template) => {
  const caret = template.indexOf('|');
  return {
    text: template.replace('|', ''),
    caret: caret >= 0 ? caret : template.replace('|', '').length,
  };
};