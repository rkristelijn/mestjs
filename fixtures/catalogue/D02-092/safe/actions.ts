// catalogue D02-092, safe form: session checked, arguments parsed with zod.
'use server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { auth } from '@/lib/auth';

const Schema = z.object({ email: z.string().email() });
export async function updateEmail(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error('unauthorized');
  const { email } = Schema.parse({ email: formData.get('email') });
  await db.user.update({ where: { id: session.userId }, data: { email } });
}
