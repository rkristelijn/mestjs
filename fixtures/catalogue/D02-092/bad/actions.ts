// catalogue D02-092, bad form. INTENTIONAL (CWE-20): server action trusts its argument.
'use server';
import { db } from '@/lib/db';

export async function updateEmail(formData: FormData) {
  const email = formData.get('email') as string;
  await db.user.update({ where: { id: formData.get('id') as string }, data: { email } });
}
