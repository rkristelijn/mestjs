// catalogue D01-062, safe form: a view model named vm, no node:vm involved.
type ViewModel = { title: string; items: string[] };
export const render = (vm: ViewModel) => `<h1>${vm.title}</h1>${vm.items.length}`;
