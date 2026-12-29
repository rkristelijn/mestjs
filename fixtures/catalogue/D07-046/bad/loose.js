// catalogue D07-046, bad form. INTENTIONAL (CWE-208): loose equality on a signature.
module.exports.verify = (expectedSignature, signature) => signature == expectedSignature;
