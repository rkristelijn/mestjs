// catalogue D03-025, safe form: javascript word in text and a non-link attribute only.
import React from 'react';

export const Note = () => (
  <p title="javascript:alert(1)">Learn about the javascript: scheme here.</p>
);
