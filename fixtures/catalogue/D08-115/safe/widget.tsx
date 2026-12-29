// catalogue D08-115, safe form: client module imports no server code.
'use client';
import { useState } from 'react';
export const Widget = () => {
  const [n] = useState(0);
  return <p>{n}</p>;
};
