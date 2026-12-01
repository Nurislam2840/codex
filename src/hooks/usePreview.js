import { useState, useEffect, useCallback, useMemo } from 'react';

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
        level: d.level || 'log',
        message: String(d.message ?? ''),
        time: new Date().toLocaleTimeString(),
      }]);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const clearLogs = useCallback(() => setLogs([]), []);
  const filteredLogs = useMemo(
    () => logs.filter(l => filter === 'all' || l.level === filter),
    [logs, filter]
  );

  return {
    showPreview, setShowPreview,
    logs, filteredLogs, clearLogs,
    showConsole, setShowConsole,
    filter, setFilter, device, setDevice,
  };
};