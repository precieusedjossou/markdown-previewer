import { useState } from 'react';
import { marked } from 'marked';
import './App.css';

function App() {
  const [markdown, setMarkdown] = useState(`# Bienvenue 👋

## Ceci est un prévisualiseur Markdown

Vous pouvez taper du **Markdown** ici.

- Texte en *italique*
- [Lien](https://example.com)
- \`code\`
- \`\`\`
Bloc de code
\`\`\`

> Citation

![Image](https://via.placeholder.com/100)
`);

  return (
    <div className="App">
      <h1 className="title">📝 Markdown Previewer</h1>

      <div className="editorWrap">
        <div className="toolbar">Editeur</div>
        <textarea
          id="editor"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
      </div>

      <div className="previewWrap">
        <div className="toolbar">Aperçu</div>
        <div
          id="preview"
          dangerouslySetInnerHTML={{ __html: marked.parse(markdown) }}
        />
      </div>
    </div>
  );
}

export default App;
