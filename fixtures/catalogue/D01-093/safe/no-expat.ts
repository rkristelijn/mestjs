// catalogue D01-093, safe form: node-expat named only in a comment.
import { XMLParser } from 'fast-xml-parser';
import type { Request } from 'express';

// node-expat was replaced; entities are off here.
export const read = (req: Request) => new XMLParser({ processEntities: false }).parse(String(req.query.xml));
