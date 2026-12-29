// catalogue D08-052, bad form. INTENTIONAL (CWE-125): noAssert flag on Buffer read.
const buf = Buffer.alloc(8);
const a = buf.readUInt32LE(4, true);
const b = buf.readDoubleBE(0, true);
module.exports = { a, b };
