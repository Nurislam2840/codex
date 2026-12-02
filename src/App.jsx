import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import JSZip from 'jszip';
import LZString from 'lz-string';
import {
  FiPlus, FiShare2, FiDownload, FiSave, FiAlignLeft, FiSearch, FiPlay,
  FiSun, FiMoon, FiMaximize2, FiCommand, FiArchive, FiFilePlus, FiCode,
  FiMinimize2,
} from 'react-icons/fi';

import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import TabBar from './components/TabBar';
import EditorPane from './components/EditorPane';
import MobileToolbar from './components/MobileToolbar';
import SnippetBar from './components/SnippetBar';
import SelectionBar from './components/SelectionBar';
import LivePreview from './components/LivePreview';
import StatusBar from './components/StatusBar';
import CommandPalette from './components/CommandPalette';
import ContextMenu from './components/ContextMenu';
import CustomAlert from './components/CustomAlert';
import ShortcutsModal from './components/ShortcutsModal';
import SettingsSheet from './components/SettingsSheet';
import NewFileSheet from './components/NewFileSheet';
import AboutSheet from './components/AboutSheet';
import PrivacySheet from './components/PrivacySheet';

import { useSettings } from './hooks/useSettings';
import { useFiles } from './hooks/useFiles';
import { usePreview } from './hooks/usePreview';
import { useToast } from './hooks/useToast';
import { useEditorActions } from './hooks/useEditorActions';

import { isLightTheme, THEMES } from './utils/themes';
import { getLanguage } from './utils/languages';
import { buildPreviewHtml } from './utils/previewBuilder';
import { formatCode } from './utils/format';
import { downloadBlob } from './utils/download';
import { parseSnippet } from './utils/snippets';
import { copyText } from './utils/clipboard';
import { useTouchSelection } from './hooks/useTouchSelection';

import './App.css';

// Reads a code share link (#code=...) once when the app starts.
const readSharedCode = () => {
  const hash = window.location.hash;
  if (!hash.startsWith('#code=')) return null;
  try {
    const code = LZString.decompressFromEncodedURIComponent(hash.slice(6));
    if (!code) return null;
    return {
      id: 'shared-' + Date.now().toString(36),
      name: 'shared.js',
      language: getLanguage('shared.js'),
      content: code,
    };
  } catch {
    return null;
  }
};

const CLOSED_ALERT = {
  visible: false, type: 'info', title: '', message: '',
  isPrompt: false, defaultValue: '', onConfirm: null,
};

export default function App() {
  const { settings, updateSetting, resetSettings } = useSettings();
  const [sharedFile] = useState(readSharedCode);
  const { toastMsg, showToast } = useToast();

  const [alertConfig, setAlertConfig] = useState(CLOSED_ALERT);
  const showAlert = useCallback((type, title, message, isPrompt = false, onConfirm = null, defaultValue = '') => {
    setAlertConfig({ visible: true, type, title, message, isPrompt, onConfirm, defaultValue });
  }, []);
  const closeAlert = useCallback(() => setAlertConfig(a => ({ ...a, visible: false })), []);

  const {
    files, openFiles, activeFile, activeId, openFile, closeTab,
    createFile, renameFile, duplicateFile, deleteFile, reorderFile,
    updateContent, commit, justSaved, lastSaveTime, dirtyIds,
  } = useFiles({ autoSave: settings.autoSave, sharedFile });

  const {
    showPreview, setShowPreview, logs, filteredLogs, clearLogs,
    showConsole, setShowConsole, filter, setFilter, device, setDevice,
  } = usePreview();

  const [previewHtml, setPreviewHtml] = useState('');
  const filesRef = useRef(files);
  filesRef.current = files;
  const rebuildPreview = useCallback(() => setPreviewHtml(buildPreviewHtml(filesRef.current)), []);

  // Rebuild the preview shortly after edits, instead of on every keystroke.
  useEffect(() => {
    if (!showPreview) return undefined;
    const t = setTimeout(rebuildPreview, 300);
    return () => clearTimeout(t);
  }, [files, showPreview, rebuildPreview]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sheet, setSheet] = useState(null); // settings | newfile | about | privacy | shortcuts
  const [zen, setZen] = useState(false);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [selectionCount, setSelectionCount] = useState(0);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });
  const [recentCommands, setRecentCommands] = useState([]);

  const editorRef = useRef(null);
  const [monacoInstance, setMonacoInstance] = useState(null);
  const editorWrapRef = useRef(null);
  const pendingSaveRef = useRef(false);
  const editor = useEditorActions(editorRef);
  useTouchSelection(editorRef, editorWrapRef);

  const isLight = isLightTheme(settings.theme);

  // Make sure the editor always shows the palette for the selected theme.
  useEffect(() => {
    if (!monacoInstance) return;
    const name = THEMES.find(t => t.id === settings.theme)?.monaco || 'codex-dark';
    monacoInstance.editor.setTheme(name);
  }, [monacoInstance, settings.theme]);

  const existingNames = useMemo(() => files.map(f => f.name.toLowerCase()), [files]);
  const closeSheet = useCallback(() => setSheet(null), []);
  const toggleTheme = useCallback(
    () => updateSetting('theme', isLight ? 'dark' : 'light'),
    [isLight, updateSetting]
  );

  // Mobile gestures: swipe right from the screen edge to open the explorer,
  // swipe left on the open explorer to close it.
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const onStart = (e) => {
      const t = e.touches[0];
      if (sidebarOpen ? t.clientX < 320 : t.clientX < 24) {
        tracking = true;
        startX = t.clientX;
        startY = t.clientY;
      }
    };
    const onEnd = (e) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);
      if (dy > 48) return;
      if (!sidebarOpen && dx > 64) setSidebarOpen(true);
      if (sidebarOpen && dx < -64) setSidebarOpen(false);
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [sidebarOpen]);

  useEffect(() => {
    if (!sharedFile) return;
    window.history.replaceState(null, '', window.location.pathname);
    showAlert('success', 'Code loaded', `${sharedFile.name} was opened from the share link.`);
  }, [sharedFile, showAlert]);

  // ---- File actions -------------------------------------------------------

  const handleNewFile = useCallback(() => {
    setSidebarOpen(false);
    setPaletteOpen(false);
    setSheet('newfile');
  }, []);

  const handleCreateFromSheet = useCallback((name, content) => {
    createFile(name, content);
    setSheet(null);
    showToast(`${name} created`);
  }, [createFile, showToast]);

  const handleRename = useCallback((id) => {
    const file = files.find(f => f.id === id);
    if (!file) return;
    showAlert('info', 'Rename file', 'Enter a new name for this file.', true, (name) => {
      const clean = (name || '').trim();
      if (!clean || clean === file.name) return;
      if (existingNames.includes(clean.toLowerCase())) {
        showAlert('danger', 'Name taken', 'A file with this name already exists.');
        return;
      }
      renameFile(id, clean);
    }, file.name);
  }, [files, existingNames, showAlert, renameFile]);

  const handleDelete = useCallback((id) => {
    const file = files.find(f => f.id === id);
    if (!file) return;
    showAlert(
      'danger', 'Delete file',
      `"${file.name}" will be permanently deleted from this device.`,
      false,
      () => { deleteFile(id); showToast('File deleted'); }
    );
  }, [files, showAlert, deleteFile, showToast]);

  const handleDuplicate = useCallback((id) => {
    duplicateFile(id);
    showToast('File duplicated');
  }, [duplicateFile, showToast]);

  const handleImportDevice = useCallback((name, content) => {
    createFile(name, content);
    setSidebarOpen(false);
    showToast(`${name} opened`);
  }, [createFile, showToast]);

  const handleImportUrl = useCallback(() => {
    showAlert('info', 'Import from URL', 'Paste the link to a text or code file.', true, async (url) => {
      const clean = (url || '').trim();
      if (!clean) return;
      try {
        const res = await fetch(clean);
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const text = await res.text();
        const last = decodeURIComponent(clean.split('?')[0].split('/').pop() || '');
        handleImportDevice(last || 'imported.txt', text);
      } catch (err) {
        showAlert('danger', 'Import failed', err.message || 'Could not fetch this link.');
      }
    });
  }, [showAlert, handleImportDevice]);

  const exportZip = useCallback(async () => {
    try {
      const zip = new JSZip();
      const seen = new Set();
      files.forEach(f => {
        const name = seen.has(f.name) ? `${f.id}-${f.name}` : f.name;
        seen.add(f.name);
        zip.file(name, f.content);
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(blob, 'codex-project.zip');
      showToast('Project exported');
    } catch (err) {
      showAlert('danger', 'Export failed', err.message);
    }
  }, [files, showAlert, showToast]);

  // Saves the current file to the phone, in this order:
  // 1. system save dialog (folder + name) where the browser supports it;
  // 2. Android share sheet, where "Files" or Drive can overwrite an existing file;
  // 3. plain download to Downloads (a new name is used if it exists).
  const downloadFile = useCallback(async () => {
    if (!activeFile) return;
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });

    if (typeof window.showSaveFilePicker === 'function' && window.isSecureContext) {
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: activeFile.name });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        showToast(`${activeFile.name} saved`);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    const file = new File([blob], activeFile.name, { type: 'text/plain' });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: activeFile.name });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return; // user closed the share sheet
      }
    }

    downloadBlob(blob, activeFile.name);
    showToast(`${activeFile.name} saved to Downloads`);
  }, [activeFile, showToast]);

  const handleShare = useCallback(() => {
    if (!activeFile) return;
    const compressed = LZString.compressToEncodedURIComponent(activeFile.content);
    const url = `${window.location.origin}${window.location.pathname}#code=${compressed}`;
    const fallback = () => showAlert('info', 'Share link', url);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast('Share link copied'), fallback);
    } else {
      fallback();
    }
  }, [activeFile, showAlert, showToast]);

  // ---- Editor actions -----------------------------------------------------

  const handleFormat = useCallback(async () => {
    if (!activeFile) return;
    try {
      const formatted = await formatCode(activeFile.content, activeFile.language, settings.tabSize);
      updateContent(formatted);
      showToast('Formatted');
    } catch (err) {
      if (/not supported/i.test(err.message)) {
        showAlert('info', 'Format', err.message);
      } else {
        showAlert('danger', 'Format failed', err.message || 'Check the syntax and try again.');
      }
    }
  }, [activeFile, settings.tabSize, updateContent, showAlert, showToast]);

  // Save = keep the file in the app AND write it to the phone.
  const saveNow = useCallback(async () => {
    commit();
    await downloadFile();
  }, [commit, downloadFile]);

  const handleSave = useCallback(async () => {
    if (settings.formatOnSave && activeFile) {
      try {
        const formatted = await formatCode(activeFile.content, activeFile.language, settings.tabSize);
        if (formatted !== activeFile.content) {
          updateContent(formatted);
          pendingSaveRef.current = true; // saved by the effect below, once the formatted text is in state
          return;
        }
      } catch {
        /* unsupported language or syntax error: save as written */
      }
    }
    await saveNow();
  }, [settings.formatOnSave, settings.tabSize, activeFile, updateContent, saveNow]);

  useEffect(() => {
    if (pendingSaveRef.current) {
      pendingSaveRef.current = false;
      saveNow();
    }
  }, [files, saveNow]);

  const handleCopy = useCallback(async () => {
    const text = editor.getSelectedText();
    if (!text) return;
    const ok = await copyText(text);
    showToast(ok ? 'Copied' : 'Copy failed');
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast]);

  const handleCut = useCallback(async () => {
    const text = editor.getSelectedText();
    if (!text) return;
    const ok = await copyText(text);
    if (ok) {
      editor.deleteSelection();
      showToast('Cut');
    } else {
      showAlert('danger', 'Cut failed', 'Clipboard access was denied.');
    }
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast, showAlert]);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      editor.replaceSelection(text);
      showToast('Pasted');
    } catch {
      showAlert('info', 'Paste', 'Long-press in the text box and choose Paste, or allow clipboard access.');
    }
    setContextMenu(c => ({ ...c, visible: false }));
  }, [editor, showToast, showAlert]);

  const handleFind = useCallback(() => {
    editorRef.current?.getAction('actions.find')?.run();
  }, []);

  // Inserts a snippet at the cursor and places the caret at the "|" marker.
  const insertSnippet = useCallback((template) => {
    const ed = editorRef.current;
    const model = ed?.getModel();
    const sel = ed?.getSelection();
    if (!ed || !model || !sel) return;
    const { text, caret } = parseSnippet(template);
    const startOffset = model.getOffsetAt({ lineNumber: sel.startLineNumber, column: sel.startColumn });
    ed.executeEdits('snippet', [{ range: sel, text, forceMoveMarkers: true }]);
    ed.setPosition(model.getPositionAt(startOffset + caret));
    ed.focus();
  }, []);

  const handleRun = useCallback(() => {
    setShowPreview(true);
    clearLogs();
    rebuildPreview();
  }, [setShowPreview, clearLogs, rebuildPreview]);

  const togglePreview = useCallback(() => {
    if (showPreview) setShowPreview(false);
    else handleRun();
  }, [showPreview, setShowPreview, handleRun]);

  const handleMount = useCallback((ed, monaco) => {
    editorRef.current = ed;
    window.monaco = monaco;
    setMonacoInstance(monaco);

    ed.onDidChangeCursorPosition(e => setCursor({ line: e.position.lineNumber, col: e.position.column }));
    ed.onDidChangeCursorSelection(e => {
      const model = ed.getModel();
      if (!model) return;
      const sel = e.selection;
      setSelectionCount(sel && !sel.isEmpty() ? model.getValueInRange(sel).length : 0);
    });

    ed.onContextMenu(e => {
      // On touch screens a long-press is text selection, not a right-click.
      if (window.matchMedia('(pointer: coarse)').matches) return;
      e.event.preventDefault();
      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      if (e.event.posx !== undefined) { x = e.event.posx; y = e.event.posy; }
      setContextMenu({
        visible: true,
        x: Math.max(10, Math.min(x, window.innerWidth - 220)),
        y: Math.max(10, Math.min(y, window.innerHeight - 280)),
      });
    });
  }, [editor.safeRange]);

  // ---- Keyboard -----------------------------------------------------------

  const keyHandlersRef = useRef({});
  keyHandlersRef.current = {
    handleSave, togglePreview, handleFormat, handleNewFile, handleFind,
    toggleSidebar: () => setSidebarOpen(v => !v),
    openPalette: () => setPaletteOpen(p => !p),
    openShortcuts: () => setSheet('shortcuts'),
    openSettings: () => setSheet('settings'),
    closeAll: () => {
      setSheet(null);
      setPaletteOpen(false);
      setContextMenu(c => ({ ...c, visible: false }));
    },
  };

  useEffect(() => {
    const onKey = (e) => {
      const h = keyHandlersRef.current;
      if (e.key === 'Escape') { h.closeAll(); return; }
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      if (e.shiftKey && key === 'p') { e.preventDefault(); h.openPalette(); }
      else if (e.shiftKey && key === 'f') { e.preventDefault(); h.handleFormat(); }
      else if (e.shiftKey && key === 'n') { e.preventDefault(); h.handleNewFile(); }
      else if (key === 's') { e.preventDefault(); h.handleSave(); }
      else if (e.key === 'Enter') { e.preventDefault(); h.togglePreview(); }
      else if (key === 'f') { e.preventDefault(); h.handleFind(); }
      else if (key === 'b') { e.preventDefault(); h.toggleSidebar(); }
      else if (e.key === '/') { e.preventDefault(); h.openShortcuts(); }
      else if (e.key === ',') { e.preventDefault(); h.openSettings(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ---- Command palette ----------------------------------------------------

  const commands = useMemo(() => [
    { id: 'new', label: 'New file', icon: <FiFilePlus />, action: handleNewFile },
    { id: 'format', label: 'Format document', icon: <FiAlignLeft />, action: handleFormat },
    { id: 'save', label: 'Save', icon: <FiSave />, action: handleSave },
    { id: 'download', label: 'Save current file to phone', icon: <FiDownload />, action: downloadFile },
    { id: 'zip', label: 'Export project as ZIP', icon: <FiArchive />, action: exportZip },
    { id: 'share', label: 'Copy share link', icon: <FiShare2 />, action: handleShare },
    { id: 'find', label: 'Find and replace', icon: <FiSearch />, action: handleFind },
    { id: 'run', label: 'Run preview', icon: <FiPlay />, action: handleRun },
    { id: 'theme', label: isLight ? 'Switch to Midnight theme' : 'Switch to Daylight theme', icon: isLight ? <FiMoon /> : <FiSun />, action: toggleTheme },
    { id: 'zen', label: zen ? 'Exit zen mode' : 'Zen mode', icon: zen ? <FiMinimize2 /> : <FiMaximize2 />, action: () => setZen(z => !z) },
    { id: 'shortcuts', label: 'Keyboard shortcuts', icon: <FiCommand />, action: () => setSheet('shortcuts') },
  ], [handleNewFile, handleFormat, handleSave, downloadFile, exportZip, handleShare, handleFind, handleRun, isLight, toggleTheme, zen]);

  const runCommand = useCallback((cmd) => {
    setPaletteOpen(false);
    setRecentCommands(prev => [cmd.id, ...prev.filter(id => id !== cmd.id)].slice(0, 5));
    cmd.action();
  }, []);

  // ---- Render -------------------------------------------------------------

  return (
    <div className={`app ${isLight ? 'theme-light' : 'theme-dark'} ${zen ? 'is-zen' : ''}`}>
      {!zen && (
        <TopBar
          isLight={isLight}
          onToggleSidebar={() => setSidebarOpen(v => !v)}
          onToggleTheme={toggleTheme}
          onRun={handleRun}
          onSave={handleSave}
          justSaved={justSaved}
          onActions={() => setPaletteOpen(true)}
          onSettings={() => setSheet('settings')}
        />
      )}

      <div className="workspace">
        {!zen && (
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            files={files}
            activeId={activeId}
            onSelect={openFile}
            onNewFile={handleNewFile}
            onImportDevice={handleImportDevice}
            onImportUrl={handleImportUrl}
            onRename={handleRename}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            onReorder={reorderFile}
          />
        )}

        <section className="editor-column">
          {activeFile ? (
            <>
              {!zen && (
                <TabBar
                  files={openFiles}
                  activeId={activeId}
                  dirtyIds={dirtyIds}
                  onSelect={openFile}
                  onClose={closeTab}
                />
              )}
              <EditorPane
                file={activeFile}
                settings={settings}
                onChange={updateContent}
                onMount={handleMount}
                wrapperRef={editorWrapRef}
              />
              {!zen && (
                <>
                  <div className="touch-only">
                    <MobileToolbar
                      onUndo={editor.undo}
                      onRedo={editor.redo}
                      onTab={editor.tab}
                      onEnter={editor.enter}
                      onDelete={editor.backspace}
                    />
                    {selectionCount > 0 && (
                      <SelectionBar
                        onCopy={handleCopy}
                        onCut={handleCut}
                        onPaste={handlePaste}
                        onSelectAll={editor.selectAll}
                        onClear={editor.clearSelection}
                      />
                    )}
                  </div>
                  {settings.showSnippets && (
                    <SnippetBar language={activeFile.language} onInsert={insertSnippet} />
                  )}
                </>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-mark"><FiCode size={26} /></div>
              <h2>Start building</h2>
              <p>Create a file from a template, or open one from your device.</p>
              <div className="empty-actions">
                <button className="btn primary" onClick={handleNewFile}><FiPlus size={16} /> New file</button>
                <button className="btn" onClick={() => setSidebarOpen(true)}>Open explorer</button>
              </div>
            </div>
          )}
        </section>

        {showPreview && (
          <LivePreview
            html={previewHtml}
            device={device}
            setDevice={setDevice}
            onClose={() => setShowPreview(false)}
            onRerun={handleRun}
            showConsole={showConsole}
            setShowConsole={setShowConsole}
            logs={filteredLogs}
            filter={filter}
            setFilter={setFilter}
            clearLogs={clearLogs}
          />
        )}
      </div>

      {!zen && (
        <StatusBar
          file={activeFile}
          dirty={activeFile ? dirtyIds.has(activeFile.id) : false}
          cursor={cursor}
          selection={selectionCount}
          lastSaveTime={lastSaveTime}
          tabSize={settings.tabSize}
          onSave={handleSave}
        />
      )}

      {zen && (
        <button className="zen-exit" onClick={() => setZen(false)} title="Exit zen mode">
          <FiMinimize2 size={14} /> Exit zen
        </button>
      )}

      {sheet === 'settings' && (
        <SettingsSheet
          settings={settings}
          onChange={updateSetting}
          onReset={resetSettings}
          onClose={closeSheet}
          onShortcuts={() => setSheet('shortcuts')}
          onPrivacy={() => setSheet('privacy')}
          onAbout={() => setSheet('about')}
        />
      )}
      {sheet === 'newfile' && (
        <NewFileSheet onClose={closeSheet} onCreate={handleCreateFromSheet} existingNames={existingNames} />
      )}
      {sheet === 'about' && <AboutSheet onClose={closeSheet} />}
      {sheet === 'privacy' && <PrivacySheet onClose={closeSheet} />}
      {sheet === 'shortcuts' && <ShortcutsModal onClose={closeSheet} />}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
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

      <CustomAlert config={alertConfig} onClose={closeAlert} />

      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </div>
  );
}