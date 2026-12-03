import { Compartment, EditorState, Annotation } from '@codemirror/state';
import {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter,
  drawSelection, dropCursor, highlightSpecialChars,
} from '@codemirror/view';
import {
  defaultKeymap, history, historyKeymap, indentWithTab,
} from '@codemirror/commands';
import {
  syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput, indentUnit,
  foldGutter, foldKeymap, StreamLanguage,
} from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { search, searchKeymap } from '@codemirror/search';
import { tags } from '@lezer/highlight';

import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { json } from '@codemirror/lang-json';
import { markdown } from '@codemirror/lang-markdown';
import { sql } from '@codemirror/lang-sql';
import { php } from '@codemirror/lang-php';
import { c, cpp, csharp, kotlin } from '@codemirror/legacy-modes/mode/clike';
import { go } from '@codemirror/legacy-modes/mode/go';
import { rust } from '@codemirror/legacy-modes/mode/rust';

import { baseColor, tokenColor } from './themes';

// Every part that can change at runtime gets its own compartment, so settings
// and language changes do not rebuild the editor.
export const C = {
  language: new Compartment(),
  highlight: new Compartment(),
  theme: new Compartment(),
  wrap: new Compartment(),
  numbers: new Compartment(),
  tab: new Compartment(),
};

// Set on transactions that come from the app (formatting, file switch),
// so they are not reported back as user edits.
export const External = Annotation.define();

const LANGUAGE = {
  javascript: () => javascript({ jsx: true }),
  typescript: () => javascript({ typescript: true, jsx: true }),
  html: () => html(),
  css: () => css(),
  scss: () => css(),
  less: () => css(),
  json: () => json(),
  markdown: () => markdown(),
  python: () => python(),
  java: () => java(),
  kotlin: () => StreamLanguage.define(kotlin),
  csharp: () => StreamLanguage.define(csharp),
  c: () => StreamLanguage.define(c),
  cpp: () => StreamLanguage.define(cpp),
  go: () => StreamLanguage.define(go),
  rust: () => StreamLanguage.define(rust),
  php: () => php(),
  sql: () => sql(),
};

export const languageExtension = (lang) => (LANGUAGE[lang] ? LANGUAGE[lang]() : []);

// Maps the colour keys to highlight tags.
const TAGS = {
  keyword: tags.keyword,
  string: tags.string,
  number: tags.number,
  comment: tags.comment,
  function: tags.function(tags.variableName),
  type: tags.typeName,
  variable: tags.variableName,
  tag: tags.tagName,
  attributeName: tags.attributeName,
  attributeValue: tags.attributeValue,
  atom: tags.atom,
  regexp: tags.regexp,
  meta: tags.meta,
  propertyName: tags.propertyName,
  className: tags.className,
  operator: tags.operator,
};

const styleCache = new Map();

// One highlight style per (theme, language, user colours). Changing a colour
// in the Syntax colours screen produces a new style straight away.
export const highlightStyleFor = (mode, lang, syntax) => {
  const key = `${mode}:${lang}:${JSON.stringify(syntax?.[mode] || {})}`;
  if (styleCache.has(key)) return styleCache.get(key);
  const specs = Object.keys(TAGS).map(k => ({
    tag: TAGS[k],
    color: `#${tokenColor(mode, lang, k, syntax)}`,
    fontStyle: k === 'comment' ? 'italic' : undefined,
  }));
  const style = syntaxHighlighting(HighlightStyle.define(specs));
  if (styleCache.size > 200) styleCache.clear();
  styleCache.set(key, style);
  return style;
};

export const editorTheme = (settings) => {
  const col = (key) => `#${baseColor(settings.theme, key, settings.syntax)}`;
  const dark = settings.theme !== 'light';
  return EditorView.theme({
    '&': { color: col('text'), backgroundColor: col('bg'), height: '100%' },
    '.cm-scroller': { fontFamily: settings.fontFamily, lineHeight: '1.6' },
    '.cm-content': {
      caretColor: col('caret'),
      fontSize: `${settings.fontSize}px`,
      paddingBottom: '150px', // room for the key bar and snippet bar
    },
    '.cm-gutters': { backgroundColor: col('bg'), color: col('lineNumber'), border: 'none' },
    '.cm-activeLine': { backgroundColor: col('activeLine') },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: col('text') },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': {
      backgroundColor: `${col('selection')} !important`,
    },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: col('caret') },
    '.cm-matchingBracket': { backgroundColor: col('selection'), color: `${col('text')} !important` },
    '.cm-panels': { backgroundColor: col('activeLine'), color: col('text') },
  }, { dark });
};

const applySettingExtensions = (file, settings) => ({
  language: languageExtension(file.language),
  highlight: highlightStyleFor(settings.theme, file.language, settings.syntax),
  theme: editorTheme(settings),
  wrap: settings.wordWrap ? EditorView.lineWrapping : [],
  numbers: settings.lineNumbers ? [lineNumbers(), highlightActiveLineGutter()] : [],
  tab: [EditorState.tabSize.of(settings.tabSize), indentUnit.of(' '.repeat(settings.tabSize))],
});

// Full extension list for a new editor state.
export const buildExtensions = (file, settings, listener) => {
  const v = applySettingExtensions(file, settings);
  return [
    C.language.of(v.language),
    C.highlight.of(v.highlight),
    C.theme.of(v.theme),
    C.wrap.of(v.wrap),
    C.numbers.of(v.numbers),
    C.tab.of(v.tab),
    history(),
    drawSelection(),
    dropCursor(),
    indentOnInput(),
    bracketMatching(),
    closeBrackets(),
    highlightActiveLine(),
    highlightSpecialChars(),
    foldGutter(),
    search({ top: true }),
    EditorView.contentAttributes.of({ spellcheck: 'false', autocorrect: 'off', autocapitalize: 'off' }),
    keymap.of([
      ...closeBracketsKeymap,
      // Mod-Enter is used by the app for the preview, so it is not mapped here.
      ...defaultKeymap.filter(b => b.key !== 'Mod-Enter'),
      ...searchKeymap,
      ...historyKeymap,
      ...foldKeymap,
      indentWithTab,
    ]),
    listener,
  ];
};

// Reconfigures an existing editor (after a file switch or a settings change).
export const applySettings = (view, file, settings) => {
  const v = applySettingExtensions(file, settings);
  view.dispatch({
    effects: [
      C.language.reconfigure(v.language),
      C.highlight.reconfigure(v.highlight),
      C.theme.reconfigure(v.theme),
      C.wrap.reconfigure(v.wrap),
      C.numbers.reconfigure(v.numbers),
      C.tab.reconfigure(v.tab),
    ],
  });
};

// Languages that have syntax colours in the Syntax colours screen.
export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGE);
