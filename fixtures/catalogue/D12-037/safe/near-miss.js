// catalogue D12-037, safe form: same name on a plain class, not a React component.
class Scheduler {
  componentWillMount() {
    return 'not a react lifecycle';
  }
}
module.exports = Scheduler;
