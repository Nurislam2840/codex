import React from 'react';
import Editor from '@monaco-editor/react';
import { setupMonaco } from '../utils/monacoSetup';
import { THEMES } from '../utils/themes';

export default function EditorPane({ file, settings, onChange, onMount, wrapperRef }) {
  const monacoTheme = THEMES.find(t => t.id === settings.theme)?.monaco || 'codex-dark';
  return (
    <div className="editor-wrapper" ref={wrapperRef}>
      <Editor
        path={file.id}
        height="100%"
        language={file.language}
        value={file.content}
        onChange={onChange}
        theme={monacoTheme}
        beforeMount={setupMonaco}
        onMount={onMount}
        options={{
          fontSize: settings.fontSize,
          fontFamily: settings.fontFamily,
          fontLigatures: true,
          lineHeight: Math.round(settings.fontSize * 1.6),
          minimap: { enabled: settings.minimap },
          wordWrap: settings.wordWrap ? 'on' : 'off',
          lineNumbers: settings.lineNumbers ? 'on' : 'off',
          tabSize: settings.tabSize,
          insertSpaces: true,
          automaticLayout: true,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          autoClosingBrackets: 'always',
          autoClosingQuotes: 'always',
          autoSurround: 'languageDefined',
          bracketPairColorization: { enabled: true },
          guides: { bracketPairs: true, indentation: true },
          matchBrackets: 'always',
          renderLineHighlight: 'all',
          renderWhitespace: 'selection',
          scrollBeyondLastLine: false,
          padding: { top: 14, bottom: 150 },
          contextmenu: false,
          selectOnLineNumbers: true,
          selectionHighlight: true,
          quickSuggestions: true,
          suggestOnTriggerCharacters: true,
          acceptSuggestionOnEnter: 'on',
          tabCompletion: 'on',
          snippetSuggestions: 'inline',
          fixedOverflowWidgets: true,
          mouseWheelZoom: true,
          folding: true,
          glyphMargin: false,
        }}
      />
    </div>
  );
}