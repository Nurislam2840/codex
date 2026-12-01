// Console bridge: forwards console output and errors from the preview
// iframe to the app. The closing tags are written literally, so the
// script actually terminates.
const CONSOLE_BRIDGE = `<script>
(function () {
  var levels = ['log', 'info', 'warn', 'error', 'debug'];
  var safe = function (a) {
    try { return typeof a === 'object' && a !== null ? JSON.stringify(a) : String(a); }
    catch (e) { return String(a); }
  };
  var post = function (level, message) {
    try { parent.postMessage({ type: 'CONSOLE_LOG', level: level, message: message }, '*'); } catch (e) {}
  };
  levels.forEach(function (level) {
    var original = console[level];
    console[level] = function () {
      var args = Array.prototype.slice.call(arguments);
      post(level, args.map(safe).join(' '));
      if (original) original.apply(console, args);
    };
  });
  window.addEventListener('error', function (e) {
    post('error', (e.message || 'Error') + (e.lineno ? ' (line ' + e.lineno + ')' : ''));
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    post('error', 'Unhandled: ' + (r && r.message ? r.message : String(r)));
  });
})();
</script>`;

const SHELL = '<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>' +
  '<p style="font-family:system-ui,sans-serif;padding:20px;color:#666">' +
  'Add an .html file to see a page preview.</p></body></html>';

// Stops user code from closing our own <style> or <script> tags early.
const escapeClose = (code, tag) =>
  code.replace(new RegExp(`</${tag}`, 'gi'), () => `<\\/${tag}`);

export const buildPreviewHtml = (files) => {
  const htmlFile = files.find(f => /\.html?$/i.test(f.name));
  const styles = files
    .filter(f => /\.css$/i.test(f.name))
    .map(f => `<style>${escapeClose(f.content, 'style')}</style>`)
    .join('\n');
  const scripts = files
    .filter(f => /\.m?js$/i.test(f.name))
    .map(f => `<script>${escapeClose(f.content, 'script')}</script>`)
    .join('\n');

  let doc = htmlFile ? htmlFile.content : SHELL;

  // Project files are inlined below. Drop the matching <link>/<script> tags,
  // otherwise the iframe fetches "style.css" or "app.js" from the app's own origin.
  const projectNames = new Set(files.map(f => f.name));
  const isProjectRef = (url) => projectNames.has(url.split(/[?#]/)[0].replace(/^\.?\//, ''));
  doc = doc.replace(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi,
    (tag, href) => (isProjectRef(href) ? '' : tag));
  doc = doc.replace(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>\s*<\/script>/gi,
    (tag, src) => (isProjectRef(src) ? '' : tag));
  const headOpen = /<head[^>]*>/i;
  if (headOpen.test(doc)) {
    doc = doc.replace(headOpen, m => m + CONSOLE_BRIDGE + styles);
  } else {
    doc = `<head>${CONSOLE_BRIDGE}${styles}</head>` + doc;
  }
  const bodyClose = /<\/body>/i;
  doc = bodyClose.test(doc)
    ? doc.replace(bodyClose, () => `${scripts}</body>`)
    : doc + scripts;
  return doc;
};