// catalogue D12-037, safe form: getDerivedStateFromProps and getSnapshotBeforeUpdate.
import React from 'react';

export class Panel extends React.PureComponent {
  static getDerivedStateFromProps(props, state) {
    return props.value !== state.value ? { value: props.value } : null;
  }
  getSnapshotBeforeUpdate() { return null; }
  render() { return <div />; }
}
