// Formatting uses Prettier's standalone build and loads only the plugin
// needed for the current language.
const PARSERS = {
  javascript: { parser: 'babel', plugins: ['babel', 'estree'] },
  typescript: { parser: 'typescript', plugins: ['typescript', 'estree'] },
  json: { parser: 'json', plugins: ['babel', 'estree'] },
  html: { parser: 'html', plugins: ['html'] },
  css: { parser: 'css', plugins: ['postcss'] },
  scss: { parser: 'scss', plugins: ['postcss'] },
  less: { parser: 'less', plugins: ['postcss'] },
  markdown: { parser: 'markdown', plugins: ['markdown'] },
  yaml: { parser: 'yaml', plugins: ['yaml'] },
};

const LOADERS = {
  babel: () => import('prettier/plugins/babel'),
  estree: () => import('prettier/plugins/estree'),
  typescript: () => import('prettier/plugins/typescript'),
  html: () => import('prettier/plugins/html'),
  postcss: () => import('prettier/plugins/postcss'),
  markdown: () => import('prettier/plugins/markdown'),
  yaml: () => import('prettier/plugins/yaml'),
};

export const formatCode = async (code, language, tabWidth = 4) => {
  const cfg = PARSERS[language];
  if (!cfg) throw new Error(`Formatting is not supported for ${language} yet.`);
  const prettier = await import('prettier/standalone');
  const plugins = await Promise.all(cfg.plugins.map(name => LOADERS[name]()));
  return prettier.format(code, {
    parser: cfg.parser,
    plugins,
    tabWidth,
    singleQuote: true,
    semi: true,
  });
};