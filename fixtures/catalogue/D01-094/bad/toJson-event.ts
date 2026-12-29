// catalogue D01-094, bad form. INTENTIONAL (CWE-611): toJson inside req.on.
import * as XML from 'xml2json';

export function collect(req: any, res: any) {
  let raw = '';
  req.on('data', (c: string) => (raw += c));
  req.on('end', () => res.json(XML.toJson(raw)));
}
