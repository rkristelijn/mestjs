// catalogue D04-074, safe form: params only select content, role from session.
import { auth } from '@/lib/auth';

export default async function Team({ params }: any) {
  const session = await auth();
  if (session?.user.role === 'owner') {
    return <p>team {params.team}</p>;
  }
  return null;
}
