export const DEFAULT_FILES = [
  {
    id: 'starter-html', name: 'index.html', language: 'html',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My App</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main>
    <h1>Hello, CodeX!</h1>
    <button id="hello">Click me</button>
  </main>
  <script src="app.js"></script>
</body>
</html>
`,
  },
  {
    id: 'starter-css', name: 'style.css', language: 'css',
    content: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #0d1117;
  color: #e6edf3;
}

h1 { color: #7aa2f7; }

button {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #7aa2f7;
  color: #0d1117;
  font-weight: 600;
  cursor: pointer;
}
`,
  },
  {
    id: 'starter-js', name: 'app.js', language: 'javascript',
    content: `const button = document.getElementById('hello');

button.addEventListener('click', () => {
  console.log('Button clicked at', new Date().toLocaleTimeString());
});
`,
  },
];

export const TEMPLATES = [
  {
    id: 'html', label: 'HTML page', name: 'index.html', language: 'html',
    hint: 'Web page with head and body',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Untitled</title>
</head>
<body>

</body>
</html>
`,
  },
  {
    id: 'css', label: 'Stylesheet', name: 'style.css', language: 'css',
    hint: 'Styles for your page', content: '/* Styles */\n\n',
  },
  {
    id: 'js', label: 'JavaScript', name: 'script.js', language: 'javascript',
    hint: 'Browser or Node script', content: '// Write your code here\n\n',
  },
  {
    id: 'ts', label: 'TypeScript', name: 'main.ts', language: 'typescript',
    hint: 'Typed JavaScript', content: '// TypeScript module\n\nexport {};\n',
  },
  {
    id: 'py', label: 'Python', name: 'main.py', language: 'python',
    hint: 'Python script',
    content: 'def main():\n    print("Hello, CodeX!")\n\n\nif __name__ == "__main__":\n    main()\n',
  },
  {
    id: 'java', label: 'Java', name: 'Main.java', language: 'java',
    hint: 'Java class with main method',
    content: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, CodeX!");\n    }\n}\n',
  },
  {
    id: 'kt', label: 'Kotlin', name: 'Main.kt', language: 'kotlin',
    hint: 'Kotlin program with main function',
    content: 'fun main() {\n    println("Hello, CodeX!")\n}\n',
  },
  {
    id: 'json', label: 'JSON', name: 'data.json', language: 'json',
    hint: 'Structured data', content: '{\n    \n}\n',
  },
  {
    id: 'md', label: 'Markdown', name: 'README.md', language: 'markdown',
    hint: 'Notes and documentation', content: '# Project title\n\nDescribe your project here.\n',
  },
  {
    id: 'empty', label: 'Empty file', name: 'untitled.txt', language: 'plaintext',
    hint: 'Start from scratch', content: '',
  },
];