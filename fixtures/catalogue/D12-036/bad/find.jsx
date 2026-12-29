// catalogue D12-036, bad form. INTENTIONAL (CWE-477): ReactDOM.findDOMNode used.
import ReactDOM from 'react-dom';
import React from 'react';

export class Box extends React.Component {
  focus() {
    const node = ReactDOM.findDOMNode(this);
    node.focus();
  }
  render() { return <input />; }
}
