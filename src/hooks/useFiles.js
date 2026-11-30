import { useState, useEffect, useRef, useCallback } from 'react';
import { loadFiles, saveFiles } from '../utils/storage';
import { getLanguage } from '../utils/languages';

export const useFiles = (autoSave = true) => {
  const [files, setFiles] = useState([]);
  const [activeFileId, setActiveFileId] = useState(null);
  const [savedFilesMap, setSavedFilesMap] = useState({});
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [justSaved, setJustSaved] = useState(false);

  const saveTimerRef = useRef(null);
  const savedIndicatorRef = useRef(null);
  const fileHandlesRef = useRef({});

  useEffect(() => {
    (async () => {
      const f = await loadFiles();
      setFiles(f);
      setActiveFileId(f[0]?.id ?? null);
      const map = {};
      f.forEach(x => { map[x.id] = x.content; });
      setSavedFilesMap(map);
    })();
  }, []);

  useEffect(() => {
    if (!files.length || !autoSave) return; // <-- AutoSave Check
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      await saveFiles(files);
      const map = {};
      files.forEach(x => { map[x.id] = x.content; });
      setSavedFilesMap(map);
      setLastSaveTime(Date.now());
    }, 600);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [files, autoSave]);

  const flashSaved = useCallback(() => {
    setJustSaved(true);
    if (savedIndicatorRef.current) clearTimeout(savedIndicatorRef.current);
    savedIndicatorRef.current = setTimeout(() => setJustSaved(false), 1500);
  }, []);

  const activeFile = files.find(f => f.id === activeFileId) || null;
  const showUnsavedDot = !!(activeFile && savedFilesMap[activeFile.id] !== activeFile.content);

  const updateContent = useCallback((newContent) => {
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: newContent ?? '' } : f));
  }, [activeFileId]);

  const createFile = useCallback((name, content = '') => {
    const newFile = {
      id: Date.now().toString(),
      name,
      path: name,
      language: getLanguage(name),
      content,
    };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
    return newFile;
  }, []);

  const renameFile = useCallback((id, newName) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, name: newName, path: newName, language: getLanguage(newName) } : f));
  }, []);

  const deleteFile = useCallback((id) => {
    setFiles(prev => {
      const next = prev.filter(f => f.id !== id);
      if (activeFileId === id) setActiveFileId(next[0]?.id ?? null);
      return next;
    });
    delete fileHandlesRef.current[id];
  }, [activeFileId]);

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
    files, setFiles, activeFile, activeFileId, setActiveFileId,
    savedFilesMap, lastSaveTime, justSaved, showUnsavedDot,
    flashSaved, updateContent, createFile, renameFile, deleteFile, reorderFile, fileHandlesRef,
  };
};