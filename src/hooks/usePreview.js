import { useState, useEffect, useCallback, useRef } from 'react';
import { buildPreviewHtml } from '../utils/previewBuilder';

export const usePreview = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [logs, setLogs] = useState([]);
  const [showConsole, setShowConsole] = useState(false);
  const [filter, setFilter] = useState('all');
  const [device, setDevice] = useState('mobile');

  useEffect(() => {
    const handler = (e) => {
      const d = e.data;
      if (!d || d.type !== 'CONSOLE_LOG') return;
      setLogs(prev => [...prev.slice(-199), {
        level: d.level || 'log', message: d.message, time: new Date().toLocaleTimeString(),
      }]);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const toggle = useCallback(() => {
    setShowPreview(p => {
      if (!p) setLogs([]);
      return !p;
    });
  }, []);

  const clearLogs = useCallback(() => setLogs([]), []);

  const filteredLogs = logs.filter(l => filter === 'all' || l.level === filter);

  return {
    showPreview, setShowPreview, toggle,
    logs, filteredLogs, clearLogs, showConsole, setShowConsole,
    filter, setFilter, device, setDevice,
    buildHtml: (files) => buildPreviewHtml(files),
  };
};