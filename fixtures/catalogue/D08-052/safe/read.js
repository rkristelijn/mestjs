// catalogue D08-052, safe form: reads without noAssert flag.
const buf = Buffer.alloc(8);
const a = buf.readUInt32LE(4);
const b = buf.readDoubleBE(0);
module.exports = { a, b };
