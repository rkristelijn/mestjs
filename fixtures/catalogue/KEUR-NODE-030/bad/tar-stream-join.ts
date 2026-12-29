// catalogue KEUR-NODE-030, bad form. INTENTIONAL (CWE-22): entry name joined, then written.
import * as tarStream from 'tar-stream';
import { createWriteStream } from 'node:fs';
import path from 'node:path';

export function unpack(input: NodeJS.ReadableStream, dest: string) {
  const extract = tarStream.extract();
  extract.on('entry', (header, stream, next) => {
    const out = path.join(dest, header.name);
    stream.pipe(createWriteStream(out)).on('finish', next);
  });
  input.pipe(extract);
}
