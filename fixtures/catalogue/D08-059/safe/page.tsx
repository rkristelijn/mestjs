// catalogue D08-059, safe form: only display fields passed.
import { Profile } from './profile';
export default async function Page() {
  const user = await getUser();
  return <Profile name={user.name} avatar={user.avatar} />;
}
