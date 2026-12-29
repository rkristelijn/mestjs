// catalogue D08-063, safe form: bind passes only a public id.
import { remove } from './actions';
export default function Page({ id }) {
  return <form action={remove.bind(null, id)} />;
}
