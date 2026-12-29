// catalogue D04-074, safe form: admin decision from the server session.
import { auth } from '@/lib/auth';

export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const session = await auth();
  const { tab } = await searchParams;
  if (session?.user.isAdmin) {
    return <p>admin tab {tab}</p>;
  }
  return <p>Forbidden</p>;
}
