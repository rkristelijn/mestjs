// catalogue D03-019, bad form. INTENTIONAL (CWE-79): sanitized use is still flagged for review.
import React from 'react';
import DOMPurify from 'dompurify';

export const Bio = ({ bio }) => (
  <section
    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(bio) }}
  />
);
