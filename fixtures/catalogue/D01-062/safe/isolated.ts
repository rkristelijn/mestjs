// catalogue D01-062, safe form: a separate V8 isolate with a memory limit.
import ivm from 'isolated-vm';
export const run = async (src: string) => {
  const isolate = new ivm.Isolate({ memoryLimit: 32 });
  const context = await isolate.createContext();
  return context.eval(src, { timeout: 50 });
};
