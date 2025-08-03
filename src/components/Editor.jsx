import React from 'react';

const Editor = ({ markdown, onChange }) => {
  return (
    <div className="editorWrap">
      <div className="toolbar">Éditeur</div>
      <textarea
        id="editor"
        value={markdown}
        onChange={onChange}
      />
    </div>
  );
};

export default Editor;
