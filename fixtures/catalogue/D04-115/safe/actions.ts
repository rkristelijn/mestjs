// catalogue D04-115, safe form: server action verifies the session first.
'use server';
import { db } from '@/lib/db';
import { auth } from '@/lib/auth';

export async function deleteUser(id: string) {
  const session = await auth();
  if (session?.user.role !== 'admin') throw new Error('forbidden');
  await db.user.delete({ where: { id } });
}
