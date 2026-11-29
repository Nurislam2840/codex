import { JAVA_MONARCH } from './javaMonarch';
import { MONACO_THEMES } from './themes';

export const setupMonaco = (monaco) => {
  const hasJava = monaco.languages.getLanguages().some(l => l.id === 'java');
  if (hasJava) {
    monaco.languages.setMonarchTokensProvider('java', JAVA_MONARCH);
  }

  Object.entries(MONACO_THEMES).forEach(([name, t]) => {
    monaco.editor.defineTheme(name, t);
  });
};