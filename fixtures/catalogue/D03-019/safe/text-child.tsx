// catalogue D03-019, safe form: text rendered as a React child, escaped by React.
import React from 'react';

export function Comment({ text }: { text: string }) {
  return <div className="comment">{text}</div>;
}
