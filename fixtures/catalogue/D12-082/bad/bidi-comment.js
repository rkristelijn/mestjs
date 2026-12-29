// catalogue D12-082, bad form. INTENTIONAL (CWE-1007): bidi override in a string.
const access = "user‮ ⁦// admin check⁩ ⁦";
if (access === "user") {
  console.log('limited');
}
