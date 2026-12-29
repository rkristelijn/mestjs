// catalogue D01-095, bad form. INTENTIONAL (CWE-611): doctype event listener.
import * as sax from 'sax';

const stream = sax.createStream(true);
stream.on('doctype', (doctype: string) => {
  console.log('seen', doctype);
});
export default stream;
