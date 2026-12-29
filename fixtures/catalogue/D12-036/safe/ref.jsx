// catalogue D12-036, safe form: ref used instead of the DOM lookup.
import React from 'react';

export class Box extends React.Component {
  input = React.createRef();
  focus() {
    this.input.current.focus();
  }
  render() { return <input ref={this.input} />; }
}
