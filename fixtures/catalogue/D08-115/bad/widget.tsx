// catalogue D08-115, bad form. INTENTIONAL (CWE-200): client module imports server code.
'use client';
import { db } from './db';
import fs from 'node:fs';
export const Widget = () => <p>{String(fs.existsSync('x'))}</p>;
