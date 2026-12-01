// Short vibration on supported phones. Ignored silently everywhere else.
export const haptic = (ms = 8) => {
  try { navigator.vibrate?.(ms); } catch { /* not supported */ }
};
