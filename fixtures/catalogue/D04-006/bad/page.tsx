// catalogue D04-006, bad form. INTENTIONAL (CWE-352): state change during render.
import { cookies } from 'next/headers';

export default async function Page({ searchParams }: { searchParams: { logout?: string } }) {
  if (searchParams.logout) {
    cookies().delete('session');
  }
  return <p>Welcome</p>;
}
