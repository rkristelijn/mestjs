// catalogue D03-019, bad form. INTENTIONAL (CWE-79): dangerouslySetInnerHTML needs review.
import React from 'react';

export function Comment({ html }: { html: string }) {
  return <div className="comment" dangerouslySetInnerHTML={{ __html: html }} />;
}
