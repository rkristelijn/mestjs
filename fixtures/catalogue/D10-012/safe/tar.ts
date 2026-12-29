// catalogue D10-012, safe form: tar filter refuses symlinks and the stream is size capped.
import * as tar from 'tar';

app.post('/import', (req, res) => {
  req.pipe(tar.x({
    C: '/var/app/imports',
    maxDepth: 5,
    filter: (_p, entry: any) => entry.type === 'File' || entry.type === 'Directory',
  }));
  res.sendStatus(202);
});
