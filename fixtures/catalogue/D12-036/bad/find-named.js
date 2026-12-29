// catalogue D12-036, bad form. INTENTIONAL (CWE-477): bare findDOMNode call.
const { findDOMNode } = require('react-dom');

function measure(component) {
  const el = findDOMNode(component);
  return el.getBoundingClientRect();
}
module.exports = { measure };
