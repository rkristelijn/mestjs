// catalogue D03-013, safe form: DOMPurify allowlist sanitize right before the sink.
import React from 'react';
import DOMPurify from 'dompurify';

export function Post({ body }: { body: string }) {
  const html = DOMPurify.sanitize(body);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
