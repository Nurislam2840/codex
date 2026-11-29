const CONSOLE_INTERCEPTOR = `<script>
(function(){
  var orig = {};
  ['log','warn','error','info','debug'].forEach(function(level){
    orig[level] = console[level];
    console[level] = function(){
      var args = Array.prototype.slice.call(arguments);
      var msg = args.map(function(a){
        try {
          if (typeof a === 'object' && a !== null) return JSON.stringify(a);
          return String(a);
        } catch(e) { return String(a); }
      }).join(' ');
      try {
        parent.postMessage({ type: 'CONSOLE_LOG', level: level, message: msg }, '*');
      } catch(e) {}
      orig[level].apply(console, args);
    };
  });
  window.onerror = function(msg, src, line, col){
    try {
      parent.postMessage({ type: 'CONSOLE_LOG', level: 'error', message: msg + ' (line ' + line + ')' }, '*');
    } catch(e){}
    return false;
  };
  window.addEventListener('unhandledrejection', function(e){
    try {
      parent.postMessage({ type: 'CONSOLE_LOG', level: 'error', message: 'Unhandled: ' + (e.reason && e.reason.message ? e.reason.message : String(e.reason)) }, '*');
    } catch(err){}
  });
})();
<\/script>`;

export const buildPreviewHtml = (files) => {
  const htmlFile = files.find(f => /\.html?$/i.test(f.name));
  const cssFiles = files.filter(f => /\.css$/i.test(f.name));
  const jsFiles = files.filter(f => /\.js$/i.test(f.name) && !/\.json$/i.test(f.name));

  let html = htmlFile ? htmlFile.content : '<h1 style="padding:20px;font-family:sans-serif;">No HTML file found</h1>';
  const css = cssFiles.map(f => `<style>${f.content}</style>`).join('');
  const js = jsFiles.map(f => `<script>${f.content}<\/script>`).join('');

  if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/<head[^>]*>/i, (m) => m + CONSOLE_INTERCEPTOR + css);
  } else {
    html = `<head>${CONSOLE_INTERCEPTOR}${css}</head>` + html;
  }
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${js}</body>`);
  } else {
    html = html + js;
  }
  return html;
};