import localforage from 'localforage';

localforage.config({ name: 'codex', storeName: 'app' });

export const DEFAULT_FILES = [
  {
    id: '1', name: 'index.html', path: 'index.html', language: 'html',
    content: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My App</title>\n</head>\n<body>\n  <h1 style="color: #58A6FF;">Hello CodeX!</h1>\n  <button onclick="testLog()">Click Me</button>\n</body>\n</html>',
  },
  {
    id: '2', name: 'style.css', path: 'style.css', language: 'css',
    content: 'body {\n    background: #0D1117;\n    color: #C9D1D9;\n    font-family: "Inter", sans-serif;\n    padding: 20px;\n}',
  },
  {
    id: '3', name: 'app.js', path: 'app.js', language: 'javascript',
    content: 'console.log("App Running...");\n\nfunction testLog() {\n    console.log("Button clicked at: " + new Date().toLocaleTimeString());\n}',
  },
];

export const loadFiles = async () => {
  const saved = await localforage.getItem('files').catch(() => null);
  return saved && saved.length ? saved : DEFAULT_FILES;
};

export const saveFiles = (files) =>
  localforage.setItem('files', files).catch(() => {});

export const loadSetting = async (key, fallback) => {
  const v = await localforage.getItem(key).catch(() => null);
  return v === null || v === undefined ? fallback : v;
};

export const saveSetting = (key, value) =>
  localforage.setItem(key, value).catch(() => {});