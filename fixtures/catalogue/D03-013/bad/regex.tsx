// catalogue D03-013, bad form. INTENTIONAL (CWE-79): regex filter instead of sanitizer.
import React from 'react';

export function Post({ body }: { body: string }) {
  const html = body.replace(/<script.*?>.*?<\/script>/gi, '');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
