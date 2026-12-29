// catalogue D01-062, bad form. INTENTIONAL (CWE-94): compiled script in a context is still not isolated.
import { Script, createContext } from 'node:vm';
export const run = (src: string) => new Script(src).runInContext(createContext({}));
