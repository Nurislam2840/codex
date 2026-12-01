import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { loadState, saveState } from '../utils/storage';
import { getLanguage } from '../utils/languages';
import { DEFAULT_FILES } from '../utils/templates';

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

const splitName = (name) => {
  const i = name.lastIndexOf('.');
  return i > 0 ? [name.slice(0, i), name.slice(i)] : [name, ''];
};

export const useFiles = ({ autoSave, sharedFile }) => {
  const [files, setFiles] = useState([]);
  const [openIds, setOpenIds] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [savedMap, setSavedMap] = useState({});
  const [ready, setReady] = useState(false);
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [justSaved, setJustSaved] = useState(false);

  // Refs always hold the latest state, so callbacks never work with stale values.
  const filesRef = useRef(files);
  const openRef = useRef(openIds);
  const activeRef = useRef(activeId);
  filesRef.current = files;
  openRef.current = openIds;
  activeRef.current = activeId;
  const flashRef = useRef(null);

  // Load once. A shared link is merged here so it can't be overwritten by the load.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const saved = await loadState('files', null);
      const tabs = await loadState('tabs', null);
      const active = await loadState('activeId', null);
      if (cancelled) return;

      let list = Array.isArray(saved) && saved.length ? saved : DEFAULT_FILES;
      let open = Array.isArray(tabs) ? tabs.filter(id => list.some(f => f.id === id)) : [];
      let current = active;

      if (sharedFile) {
        list = [...list, sharedFile];
        open = [...open, sharedFile.id];
        current = sharedFile.id;
      }
      if (!open.length) open = [list[0].id];
      if (!list.some(f => f.id === current)) current = open[0];
      if (!open.includes(current)) open = [...open, current];

      setFiles(list);
      setOpenIds(open);
      setActiveId(current);
      setSavedMap(Object.fromEntries(list.map(f => [f.id, f.content])));
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, [sharedFile]);

  const persistAll = useCallback((list, tabs, active) => {
    saveState('files', list);
    saveState('tabs', tabs);
    saveState('activeId', active);
    setSavedMap(Object.fromEntries(list.map(f => [f.id, f.content])));
    setLastSaveTime(Date.now());
  }, []);

  // Auto-save: persist shortly after the last change.
  useEffect(() => {
    if (!ready || !autoSave) return undefined;
    const t = setTimeout(() => persistAll(files, openIds, activeId), 500);
    return () => clearTimeout(t);
  }, [files, openIds, activeId, autoSave, ready, persistAll]);

  // Manual save (Ctrl+S, save button). With auto-save off this is the only way changes persist.
  const commit = useCallback(() => {
    persistAll(filesRef.current, openRef.current, activeRef.current);
    setJustSaved(true);
    clearTimeout(flashRef.current);
    flashRef.current = setTimeout(() => setJustSaved(false), 1500);
  }, [persistAll]);

  const dirtyIds = useMemo(
    () => new Set(files.filter(f => savedMap[f.id] !== f.content).map(f => f.id)),
    [files, savedMap]
  );

  const activeFile = useMemo(() => files.find(f => f.id === activeId) || null, [files, activeId]);
  const openFiles = useMemo(
    () => openIds.map(id => files.find(f => f.id === id)).filter(Boolean),
    [openIds, files]
  );

  const updateContent = useCallback((content) => {
    const id = activeRef.current;
    if (!id) return;
    setFiles(prev => prev.map(f => (f.id === id && f.content !== content ? { ...f, content } : f)));
  }, []);

  const openFile = useCallback((id) => {
    setActiveId(id);
    setOpenIds(prev => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const createFile = useCallback((name, content = '') => {
    const file = { id: uid(), name, language: getLanguage(name), content };
    setFiles(prev => [...prev, file]);
    setSavedMap(m => ({ ...m, [file.id]: null }));
    setOpenIds(prev => [...prev, file.id]);
    setActiveId(file.id);
    return file;
  }, []);

  // Closing a tab keeps the file in the explorer.
  const closeTab = useCallback((id) => {
    const prev = openRef.current;
    const idx = prev.indexOf(id);
    if (idx < 0) return;
    const next = prev.filter(x => x !== id);
    setOpenIds(next);
    if (activeRef.current === id) {
      setActiveId(next[Math.min(idx, next.length - 1)] ?? null);
    }
  }, []);

  const renameFile = useCallback((id, name) => {
    setFiles(prev => prev.map(f => (f.id === id ? { ...f, name, language: getLanguage(name) } : f)));
  }, []);

  const duplicateFile = useCallback((id) => {
    const src = filesRef.current.find(f => f.id === id);
    if (!src) return;
    const [base, ext] = splitName(src.name);
    const copy = { ...src, id: uid(), name: `${base} copy${ext}` };
    setFiles(prev => [...prev, copy]);
    setSavedMap(m => ({ ...m, [copy.id]: null }));
    setOpenIds(prev => [...prev, copy.id]);
    setActiveId(copy.id);
  }, []);

  // Permanent delete. Confirmation happens in the UI before this is called.
  const deleteFile = useCallback((id) => {
    const prevOpen = openRef.current;
    const idx = prevOpen.indexOf(id);
    const nextOpen = prevOpen.filter(x => x !== id);
    setFiles(prev => prev.filter(f => f.id !== id));
    setOpenIds(nextOpen);
    if (activeRef.current === id) {
      setActiveId(nextOpen[Math.min(Math.max(idx, 0), nextOpen.length - 1)] ?? null);
    }
  }, []);

  const reorderFile = useCallback((fromId, toId) => {
    setFiles(prev => {
      const from = prev.findIndex(f => f.id === fromId);
      const to = prev.findIndex(f => f.id === toId);
      if (from < 0 || to < 0 || from === to) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  }, []);

  return {
    files, openFiles, activeFile, activeId, ready,
    openFile, closeTab, createFile, renameFile, duplicateFile, deleteFile, reorderFile,
    updateContent, commit, justSaved, lastSaveTime, dirtyIds,
  };
};