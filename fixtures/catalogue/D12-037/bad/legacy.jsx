// catalogue D12-037, bad form. INTENTIONAL (CWE-477): legacy lifecycle methods.
import React from 'react';

export class Panel extends React.Component {
  componentWillMount() {
    this.setState({ ready: true });
  }
  componentWillReceiveProps(next) {
    this.setState({ value: next.value });
  }
  render() { return <div />; }
}
