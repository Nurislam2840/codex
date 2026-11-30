import React from 'react';
import Editor from '@monaco-editor/react';
import { FiAlignLeft } from 'react-icons/fi';
import { getFileIcon } from '../utils/languages';
import { setupMonaco } from '../utils/monacoSetup';

export default function EditorPane({
  activeFile, theme, fontSize, fontFamily, onChange, onMount, showUnsavedDot,
  onFormat, editorOptions,
}) {
  if (!activeFile) return null;
  return (
    <>
      <div className="editor-header">
        <span className="file-icon-small">{getFileIcon(activeFile.name)}</span>
        <span>{activeFile.name}</span>
        {showUnsavedDot && <span className="unsaved-dot" title="Unsaved">●</span>}
        <span className="editor-actions">
          <button className="icon-btn" onClick={onFormat} title="Format"><FiAlignLeft size={16} /></button>
        </span>
      </div>
      <div className="editor-wrapper">
        <Editor
          height="100%"
          language={activeFile.language}
          value={activeFile.content}
          onChange={onChange}
          theme={theme}
          beforeMount={setupMonaco}
          onMount={onMount}
          options={{
            fontSize,
            lineHeight: 1.6,
            fontFamily: fontFamily || "'JetBrains Mono', monospace",
            minimap: { enabled: false },
            wordWrap: 'off',
            automaticLayout: true,
            lineNumbers: 'on',
            tabSize: 4,
            insertSpaces: true,
            autoClosingBrackets: 'always',
            mouseWheelZoom: true,
            contextmenu: false,
            selectOnLineNumbers: true,
            selectionHighlight: true,
            
            // ✨ নতুন প্রিমিয়াম অ্যানিমেশন
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on', 
            smoothScrolling: true,
            
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: 'on',
            matchBrackets: 'always',
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 120 },
            fixedOverflowWidgets: true,
            bracketPairColorization: { enabled: true },
            guides: { bracketPairs: true, indentation: true },
            renderLineHighlight: 'all',
            renderWhitespace: 'selection',
            snippetSuggestions: 'inline',
            tabCompletion: 'on',
            'semanticHighlighting.enabled': true,
            ...editorOptions,
          }}
        />
      </div>
    </>
  );
}