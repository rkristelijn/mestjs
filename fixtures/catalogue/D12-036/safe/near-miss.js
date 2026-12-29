// catalogue D12-036, safe form: own method named like it, no react-dom call.
const finder = {
  findDOMNodeById(id) {
    return document.getElementById(id);
  },
};
// the string 'findDOMNode' appears only in this comment
module.exports = finder;
