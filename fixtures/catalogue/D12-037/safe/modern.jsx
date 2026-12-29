// catalogue D12-037, safe form: componentDidMount and componentDidUpdate used.
import React from 'react';

export class Panel extends React.Component {
  componentDidMount() {
    this.setState({ ready: true });
  }
  componentDidUpdate(prev) {
    if (prev.value !== this.props.value) this.setState({ value: this.props.value });
  }
  render() { return <div />; }
}
