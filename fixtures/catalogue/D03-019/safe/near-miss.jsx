// catalogue D03-019, safe form: only a comment mentions dangerouslySetInnerHTML, sandboxed iframe.
import React from 'react';

// We avoid dangerouslySetInnerHTML here and render plain text instead.
export const Preview = ({ src }) => (
  <iframe title="preview" src={src} sandbox="" />
);
