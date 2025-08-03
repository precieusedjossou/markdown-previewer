import React from 'react';
import { marked } from 'marked';

const Previewer = ({ markdown }) => {
  return (
    <div className="previewWrap">
      <div className="toolbar">Aperçu</div>
      <div
        id="preview"
        dangerouslySetInnerHTML={{
          html: marked.parse(markdown, { breaks: true }),
        }}
      />
    </div>
  );
};

export default Previewer;
