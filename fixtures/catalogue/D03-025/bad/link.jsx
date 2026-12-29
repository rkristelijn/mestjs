// catalogue D03-025, bad form. INTENTIONAL (CWE-79): javascript: URL literal in href.
import React from 'react';

export const Link1 = () => (
  <a href="javascript:alert(document.domain)">click</a>
);
