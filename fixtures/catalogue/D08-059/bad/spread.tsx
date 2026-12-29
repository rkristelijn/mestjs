// catalogue D08-059, bad form. INTENTIONAL (CWE-200): secret props to client component.
import { Profile } from './profile';
export default async function Page() {
  const user = await getUser();
  return <Profile {...user} token={user.token} password={user.password} />;
}
