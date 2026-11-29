import { useState, useRef, useCallback } from 'react';

export const useToast = () => {
  const [toastMsg, setToastMsg] = useState('');
  const timerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastMsg(''), 1400);
  }, []);

  return { toastMsg, showToast };
};