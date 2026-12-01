import localforage from 'localforage';

localforage.config({ name: 'codex', storeName: 'app' });

export const loadState = async (key, fallback = null) => {
  try {
    const value = await localforage.getItem(key);
    return value === null || value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
};

export const saveState = async (key, value) => {
  try {
    await localforage.setItem(key, value);
  } catch {
    /* storage can be full or blocked; the editor keeps working in memory */
  }
};