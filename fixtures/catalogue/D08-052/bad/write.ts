// catalogue D08-052, bad form. INTENTIONAL (CWE-787): noAssert flag on Buffer write.
const buf = Buffer.alloc(8);
buf.writeInt16BE(1024, 2, true);
buf.writeUInt8(255, 7, 1);
export default buf;
