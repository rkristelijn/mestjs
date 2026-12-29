// catalogue D03-069, bad form. INTENTIONAL (CWE-79): JSON in dangerouslySetInnerHTML script.
import React from 'react';

export const State = ({ data }: { data: unknown }) => (
  <script
    dangerouslySetInnerHTML={{ __html: `window.__DATA__=${JSON.stringify(data)}` }}
  />
);
