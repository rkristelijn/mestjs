// catalogue D08-063, bad form. INTENTIONAL (CWE-200): secret bound into action.
import { remove } from './actions';
export default function Page({ secret }) {
  return <form action={remove.bind(null, secret)} />;
}
