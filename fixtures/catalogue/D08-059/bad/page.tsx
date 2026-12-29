// catalogue D08-059, bad form. INTENTIONAL (CWE-200): whole user passed to client component.
import { Profile } from './profile';
export default async function Page() {
  const user = await getUser();
  return <Profile user={user} />;
}
