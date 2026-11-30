import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import JSZip from 'jszip';
import LZString from 'lz-string';
import { 
  FiPlus, FiCode, FiShare2, FiDownloadCloud, FiSave, 
  FiAlignLeft, FiSun, FiSearch, FiTerminal 
} from 'react-icons/fi';

import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import EditorPane from './components/EditorPane';
import MobileToolbar from './components/MobileToolbar';
import SnippetBar from './components/SnippetBar';
import LivePreview from './components/LivePreview';
import StatusBar from './components/StatusBar';
import SettingsModal from './components/SettingsModal';
import CommandPalette from './components/CommandPalette';
import ContextMenu from './components/ContextMenu';
import CustomAlert from './components/CustomAlert';
import AboutModal from './components/AboutModal';
import ShortcutsModal from './components/ShortcutsModal';

import { useSettings, FONT_MIN, FONT_MAX } from './hooks/useSettings';
import { useFiles } from './hooks/useFiles';
import { usePreview } from './hooks/usePreview';
import { useToast } from './hooks/useToast';
import { useEditorActions } from './hooks/useEditorActions';

import { isLightTheme } from './utils/themes';
import { getLanguage } from './utils/languages';

import './App.css';

export default function App() {
  const { theme, setTheme, fontSize, setFontSize } = useSettings();
  
  const [autoSave, setAutoSave] = useState(true);
  const [fontFamily, setFontFamily] = useState("'JetBrains Mono', monospace");

  const {
    files, setFiles, activeFile, activeFileId, setActiveFileId,
    lastSaveTime, justSaved, flashSaved, showUnsavedDot,
    updateContent, createFile, renameFile, deleteFile, reorderFile,
  } = useFiles(autoSave); // <-- AutoSave Connected

  const {
    showPreview, toggle: togglePreview, setShowPreview,
    logs, filteredLogs, clearLogs, showConsole, setShowConsole,
    filter, setFilter, device, setDevice, buildHtml,
  } = usePreview();

  const { toastMsg, showToast } = useToast();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPalette, setShowPalette] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [recentCommands, setRecentCommands] = useState([]);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const [selectionCount, setSelectionCount] = useState(0);
  const [selectionMode, setSelectionMode] = useState(false);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });

  const editorRef = useRef(null);
  const selectionModeRef = useRef(false);
  const selectionAnchorRef = useRef(null);

  const editor = useEditorActions(editorRef);

  const [alertConfig, setAlertConfig] = useState({
    visible: false, type: 'info', title: '', message: '',
    isPrompt: false, defaultValue: '', onConfirm: null,
  });

  const showAlert = useCallback((type, title, message, isPrompt = false, onConfirm = null, defaultValue = '') => {
    setAlertConfig({ visible: true, type, title, message, isPrompt, onConfirm, defaultValue });
  }, []);

  const isLight = isLightTheme(theme);

  const handleNewFile = useCallback(() => {
    showAlert('info', 'New File', 'Enter file name (e.g. script.py):', true, (name) => {
      if (!name) return;
      createFile(name);
      setSidebarOpen(false);
    });
  }, [showAlert, createFile]);

  const handleRename = useCallback((id) => {
    const file = files.find(f => f.id === id); if (!file) return;
    showAlert('info', 'Rename File', 'Enter new file name:', true, (name) => {
      if (!name || name === file.name) return;
      renameFile(id, name);
    }, file.name);
  }, [files, showAlert, renameFile]);

  const handleDelete = useCallback((id) => {
    showAlert('danger', 'Close File', 'Are you sure? Unsaved changes will be lost.', false, () => deleteFile(id));
  }, [showAlert, deleteFile]);

  const handleImportDevice = useCallback((name, content) => {
    const newFile = { id: Date.now().toString(), name, path: name, language: getLanguage(name), content };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
    setSidebarOpen(false);
    showAlert('success', 'File Opened', `${name} loaded!`);
  }, [setFiles, setActiveFileId, showAlert]);

  const handleImportUrl = useCallback(() => {
    showAlert('info', 'Import from URL', 'Enter file URL:', true, async (url) => {
      if (!url) return;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        const name = url.split('/').pop().split('?')[0] || 'imported.txt';
        handleImportDevice(name, text);
      } catch (err) {
        showAlert('danger', 'Import Failed', err.message);
      }
    });
  }, [showAlert, handleImportDevice]);

  const handleExportZip = useCallback(async () => {
    try {
      const zip = new JSZip();
      files.forEach(f => zip.file(f.name, f.content));
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'codex-project.zip'; a.click();
      URL.revokeObjectURL(url);
      showAlert('success', 'Exported!', 'Project exported as ZIP archive.');
    } catch (err) {
      showAlert('danger', 'Export Failed', err.message);
    }
  }, [files, showAlert]);

  const handleShareUrl = useCallback(() => {
    if (!activeFile) return;
    try {
      const compressed = LZString.compressToEncodedURIComponent(activeFile.content);
      const url = `${window.location.origin}${window.location.pathname}#code=${compressed}`;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url)
          .then(() => showAlert('success', 'Link Copied!', 'Share this URL to load the code.'))
          .catch(() => showAlert('info', 'Share URL', url));
      } else {
        showAlert('info', 'Share URL', url);
      }
    } catch {
      showAlert('danger', 'Share Failed', 'Could not generate share link.');
    }
  }, [activeFile, showAlert]);

  const handleFormat = useCallback(async () => {
    if (!activeFile) return;
    try {
      const prettier = await import('prettier/standalone');
      let parser = 'babel';
      let plugins = [await import('prettier/plugins/babel'), await import('prettier/plugins/estree')];
      const lang = activeFile.language;
      if (lang === 'html') { parser = 'html'; plugins = [await import('prettier/plugins/html')]; }
      else if (lang === 'css') { parser = 'css'; plugins = [await import('prettier/plugins/postcss')]; }
      else if (lang === 'json') { parser = 'json'; plugins = [await import('prettier/plugins/babel'), await import('prettier/plugins/estree')]; }
      else if (lang === 'markdown') { parser = 'markdown'; plugins = [await import('prettier/plugins/babel'), await import('prettier/plugins/estree')]; }
      else if (!['javascript', 'typescript'].includes(lang)) {
        showAlert('info', 'Formatting', 'Auto-formatting is best supported for HTML, CSS, JS, JSON, MD.');
        return;
      }
      const formatted = await prettier.format(activeFile.content, {
        parser, plugins, tabWidth: 4, singleQuote: true, semi: true,
      });
      updateContent(formatted);
      showAlert('success', 'Formatted!', `${activeFile.name} formatted successfully.`);
    } catch (err) {
      showAlert('danger', 'Format Failed', err.message || 'Check syntax errors.');
    }
  }, [activeFile, updateContent, showAlert]);

  const handleSave = useCallback(async () => {
    if (!activeFile) return;
    try {
      if ('showSaveFilePicker' in window && window.isSecureContext) {
        const ext = activeFile.name.split('.').pop().toLowerCase();
        const mime = { html: 'text/html', css: 'text/css', js: 'application/javascript', json: 'application/json' }[ext] || 'text/plain';
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: activeFile.name,
            types: [{ description: 'Code', accept: { [mime]: ['.' + ext] } }],
          });
          const writable = await handle.createWritable();
          await writable.write(activeFile.content);
          await writable.close();
          flashSaved();
          showAlert('success', 'Saved!', 'File saved to storage.');
          return;
        } catch (err) {
          if (err.name === 'AbortError') return;
        }
      }
      const blob = new Blob([activeFile.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = activeFile.name; a.click();
      URL.revokeObjectURL(url);
      flashSaved();
      showAlert('success', 'Downloaded!', `${activeFile.name} saved.`);
    } catch (err) {
      showAlert('danger', 'Save Failed', 'Could not save file.');
    }
  }, [activeFile, flashSaved, showAlert]);

  const handleCut = useCallback(async () => {
    const text = editor.getSelectedText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      editor.deleteSelection();
      showToast('কাট হয়েছে ✓');
    } catch { showAlert('danger', 'Cut failed', 'Clipboard denied.'); }
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast, showAlert]);

  const handleCopy = useCallback(async () => {
    const text = editor.getSelectedText();
    if (!text) return;
    try { await navigator.clipboard.writeText(text); showToast('কপি হয়েছে ✓'); }
    catch { showAlert('danger', 'Copy failed', 'Clipboard denied.'); }
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast, showAlert]);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      editor.replaceSelection(text);
      showToast('পেস্ট হয়েছে ✓');
    } catch { showAlert('danger', 'Paste Failed', 'Allow clipboard access.'); }
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast, showAlert]);

  const handleFind = useCallback(() => {
    if (editorRef.current) {
      editorRef.current.getAction('actions.find').run();
    }
  }, []);

  const handleRunCode = useCallback(() => {
    setShowPreview(true);
    clearLogs();
    showToast('Running code...');
  }, [clearLogs, showToast]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#code=')) return;
    try {
      const decompressed = LZString.decompressFromEncodedURIComponent(hash.slice(6));
      if (decompressed) {
        const newFile = {
          id: Date.now().toString(), name: 'shared.js', path: 'shared.js',
          language: 'javascript', content: decompressed,
        };
        setFiles(prev => [...prev, newFile]);
        setActiveFileId(newFile.id);
        // Delay Alert for proper render
        setTimeout(() => {
          showAlert('success', 'Code Loaded', 'Shared code has been loaded.');
        }, 500);
        window.history.replaceState(null, '', window.location.pathname);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 's') { e.preventDefault(); handleSave(); }
      else if (mod && e.key === 'Enter') { e.preventDefault(); togglePreview(); }
      else if (mod && e.shiftKey && e.key.toLowerCase() === 'p') { e.preventDefault(); setShowPalette(p => !p); }
      else if (mod && e.shiftKey && e.key.toLowerCase() === 'f') { e.preventDefault(); handleFormat(); }
      else if (mod && e.shiftKey && e.key.toLowerCase() === 'n') { e.preventDefault(); handleNewFile(); }
      else if (mod && e.key === 'f') { e.preventDefault(); handleFind(); }
      else if (mod && e.key === '/') { e.preventDefault(); setShowShortcuts(s => !s); }
      else if (e.key === 'Escape') {
        setShowShortcuts(false);
        setShowPalette(false);
        setShowSettings(false);
        setContextMenu(c => ({ ...c, visible: false }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleSave, togglePreview, handleFormat, handleNewFile, handleFind]);

  const toggleSelectMode = useCallback(() => {
    const next = !selectionModeRef.current;
    selectionModeRef.current = next;
    selectionAnchorRef.current = null;
    setSelectionMode(next);
    editor.focus();
  }, [editor]);

  const handleMount = useCallback((ed, monaco) => {
    editorRef.current = ed;
    window.monaco = monaco;

    ed.onDidChangeCursorPosition((e) => setCursorPos({ line: e.position.lineNumber, col: e.position.column }));
    ed.onDidChangeCursorSelection((e) => {
      const model = ed.getModel(); if (!model) return;
      const sel = e.selection;
      setSelectionCount(sel && !sel.isEmpty() ? model.getValueInRange(sel).length : 0);
    });

    ed.onMouseDown((e) => {
      if (!selectionModeRef.current) return;
      const pos = e.target.position; if (!pos) return;
      if (!selectionAnchorRef.current) {
        selectionAnchorRef.current = pos;
        ed.setPosition(pos);
        return;
      }
      const a = selectionAnchorRef.current;
      selectionAnchorRef.current = null;
      ed.setSelection(editor.safeRange(a.lineNumber, a.column, pos.lineNumber, pos.column));
    });

    ed.onContextMenu((e) => {
      e.event.preventDefault();
      let x = window.innerWidth / 2, y = window.innerHeight / 2;
      if (e.event.posx !== undefined) { x = e.event.posx; y = e.event.posy; }
      setContextMenu({
        visible: true,
        x: Math.max(10, Math.min(x, window.innerWidth - 220)),
        y: Math.max(10, Math.min(y, window.innerHeight - 280)),
      });
    });
  }, [editor.safeRange]);

  const commands = useMemo(() => [
    { id: 'new', label: 'New File', icon: <FiPlus />, action: handleNewFile },
    { id: 'format', label: 'Format Document', icon: <FiAlignLeft />, action: handleFormat },
    { id: 'save', label: 'Save to Device', icon: <FiSave />, action: handleSave },
    { id: 'export', label: 'Export Project ZIP', icon: <FiDownloadCloud />, action: handleExportZip },
    { id: 'share', label: 'Share via URL', icon: <FiShare2 />, action: handleShareUrl },
    { id: 'theme', label: 'Toggle Theme', icon: <FiSun />, action: () => setTheme(t => t === 'tech-dark' ? 'vs-light' : 'tech-dark') },
    { id: 'find', label: 'Find & Replace', icon: <FiSearch />, action: handleFind },
    { id: 'run', label: 'Run Code', icon: <FiTerminal />, action: handleRunCode },
  ], [handleNewFile, handleFormat, handleSave, handleExportZip, handleShareUrl, setTheme, handleFind, handleRunCode]);

  const runCommand = useCallback((cmd) => {
    setShowPalette(false);
    setRecentCommands(prev => [cmd.id, ...prev.filter(id => id !== cmd.id)].slice(0, 5));
    cmd.action();
  }, []);

  return (
    <div className={`app-container ${isLight ? 'light-mode' : ''} ${zenMode ? 'zen-mode' : ''}`}>
      
      {!zenMode && (
        <TopBar
          isLight={isLight}
          theme={theme}
          onToggleTheme={() => setTheme(isLight ? 'tech-dark' : 'vs-light')}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(v => !v)}
          onPreview={togglePreview}
          onSave={handleSave}
          justSaved={justSaved}
          onSettings={() => setShowSettings(true)}
          fontSize={fontSize}
          setFontSize={setFontSize}
          FONT_MIN={FONT_MIN}
          FONT_MAX={FONT_MAX}
        />
      )}

      <main className="main-content">
        {!zenMode && (
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            files={files}
            activeFileId={activeFileId}
            onSelectFile={setActiveFileId}
            onCreateFile={handleNewFile}
            onImportDevice={handleImportDevice}
            onImportUrl={handleImportUrl}
            onExportZip={handleExportZip}
            onShareUrl={handleShareUrl}
            onRenameFile={handleRename}
            onDeleteFile={handleDelete}
            onReorderFile={reorderFile}
          />
        )}

        <section className="editor-section">
          {activeFile ? (
            <>
              <EditorPane
                activeFile={activeFile}
                theme={theme}
                fontSize={fontSize}
                fontFamily={fontFamily}
                onChange={updateContent}
                onMount={handleMount}
                showUnsavedDot={showUnsavedDot}
                onFormat={handleFormat}
              />
              {!zenMode && (
                <>
                  <MobileToolbar
                    onUndo={editor.undo}
                    onRedo={editor.redo}
                    onTab={editor.tab}
                    onEnter={editor.enter}
                    onDelete={editor.backspace}
                    selectionMode={selectionMode}
                    onToggleSelectMode={toggleSelectMode}
                    onSelectLine={editor.selectLine}
                    onSelectAll={editor.selectAll}
                    onCopy={handleCopy}
                    onClear={editor.clearSelection}
                    hasSelection={selectionCount > 0}
                  />
                  <SnippetBar onInsert={editor.insert} />
                </>
              )}
            </>
          ) : (
            <div className="empty-state">
              <FiCode size={64} color="#58A6FF" />
              <h2>Welcome to CodeX</h2>
              <p>Premium Web Code Editor</p>
              <button onClick={handleNewFile}><FiPlus size={16} /> Create New File</button>
            </div>
          )}
        </section>

        {showPreview && (
          <LivePreview
            html={buildHtml(files)}
            device={device}
            setDevice={setDevice}
            onClose={() => setShowPreview(false)}
            showConsole={showConsole}
            setShowConsole={setShowConsole}
            logs={filteredLogs}
            filter={filter}
            setFilter={setFilter}
            clearLogs={clearLogs}
          />
        )}
      </main>

      {!zenMode && (
        <StatusBar
          language={activeFile?.language}
          cursor={cursorPos}
          lastSaveTime={lastSaveTime}
          onSave={handleSave}
        />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          theme={theme}
          setTheme={setTheme}
          fontSize={fontSize}
          setFontSize={setFontSize}
          onOpenPalette={() => { setShowSettings(false); setShowPalette(true); }}
          onOpenShortcuts={() => { setShowSettings(false); setShowShortcuts(true); }}
          onZen={() => setZenMode(z => !z)}
          onAbout={() => { setShowSettings(false); setShowAbout(true); }}
          FONT_MIN={FONT_MIN}
          FONT_MAX={FONT_MAX}
          onFind={handleFind}
          onRunCode={handleRunCode}
          autoSave={autoSave}
          onToggleAutoSave={() => setAutoSave(!autoSave)}
          fontFamily={fontFamily}
          setFontFamily={setFontFamily}
          language={activeFile?.language}
        />
      )}

      <CommandPalette
        open={showPalette}
        onClose={() => setShowPalette(false)}
        commands={commands}
        recentIds={recentCommands}
        onRun={runCommand}
      />

      <ContextMenu
        state={contextMenu}
        onClose={() => setContextMenu(c => ({ ...c, visible: false }))}
        onCut={handleCut}
        onCopy={handleCopy}
        onPaste={handlePaste}
        onSelectAll={editor.selectAll}
        onDelete={editor.deleteSelection}
        hasSelection={selectionCount > 0}
      />

      <CustomAlert 
        config={alertConfig} 
        onClose={() => setAlertConfig(a => ({ ...a, visible: false }))} 
      />

      {showAbout && (
        <AboutModal onClose={() => setShowAbout(false)} />
      )}
      
      <ShortcutsModal 
        open={showShortcuts} 
        onClose={() => setShowShortcuts(false)} 
      />

      {toastMsg && <div className="copy-toast">{toastMsg}</div>}
    </div>
  );
}