// catalogue D07-038, safe form: String.succ style helper, not a cipher.
String.prototype.succ = function () {
  return this.slice(0, this.length - 1) +
    String.fromCharCode(this.charCodeAt(this.length - 1) + 1);
};
