// catalogue D08-059, safe form: user object passed to a server component only.
import { Header } from './header';
export default async function Page() {
  const user = await getUser();
  return <Header user={user} />;
}
