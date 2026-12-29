// catalogue D01-052, safe form: Function only used as a type.
type Handler = Function;
// new Function(body) is not used; handlers are registered by name.
export const handlers: Record<string, Handler> = { ping: () => 'pong' };
