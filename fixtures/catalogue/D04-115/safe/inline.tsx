// catalogue D04-115, safe form: inline action checks the session.
import { db } from '@/lib/db';
import { verifySession } from '@/lib/session';

export default function Page() {
  async function promote(formData: FormData) {
    'use server';
    await verifySession();
    await db.user.update({ where: { id: String(formData.get('id')) }, data: { role: 'admin' } });
  }
  return <form action={promote}><button>Go</button></form>;
}
