import { JAVA_MONARCH } from './javaMonarch';
import { THEMES, buildMonacoTheme } from './themes';

export const setupMonaco = (monaco) => {
  const hasJava = monaco.languages.getLanguages().some(l => l.id === 'java');
  if (hasJava) {
    monaco.languages.setMonarchTokensProvider('java', JAVA_MONARCH);
  }
  THEMES.forEach(t => monaco.editor.defineTheme(t.monaco, buildMonacoTheme(t.id)));
};