// catalogue KEUR-NODE-030, safe form: entry resolved and checked to stay under the destination.
import * as tarStream from 'tar-stream';
import { createWriteStream } from 'node:fs';
import path from 'node:path';

export function unpack(input: NodeJS.ReadableStream, dest: string) {
  const root = path.resolve(dest);
  const extract = tarStream.extract();
  extract.on('entry', (header, stream, next) => {
    const out = path.resolve(root, header.name);
    if (!out.startsWith(root + path.sep)) { stream.resume(); return next(); }
    stream.pipe(createWriteStream(out)).on('finish', next);
  });
  input.pipe(extract);
}
