// catalogue D04-115, bad form. INTENTIONAL (CWE-862): server action without auth.
'use server';
import { db } from '@/lib/db';

export async function deleteUser(id: string) {
  await db.user.delete({ where: { id } });
}
