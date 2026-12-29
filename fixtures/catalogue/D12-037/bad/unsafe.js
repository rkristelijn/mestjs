// catalogue D12-037, bad form. INTENTIONAL (CWE-477): UNSAFE_ alias lifecycle.
const React = require('react');

class Panel extends React.Component {
  UNSAFE_componentWillUpdate(nextProps) {
    this.last = nextProps;
  }
  render() { return null; }
}
module.exports = Panel;
