// catalogue D08-052, safe form: write with an offset, no flag.
const buf = Buffer.alloc(8);
buf.writeInt16BE(1024, 2);
buf.writeUInt8(255, 7);
export default buf;
