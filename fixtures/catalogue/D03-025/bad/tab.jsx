// catalogue D03-025, bad form. INTENTIONAL (CWE-79): javascript: URL hidden with a tab.
import React from 'react';

export const Link2 = () => (
  <a href={"java\tscript:alert(1)"}>click</a>
);
