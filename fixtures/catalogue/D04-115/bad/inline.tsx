// catalogue D04-115, bad form. INTENTIONAL (CWE-862): inline action, no session.
import { db } from '@/lib/db';

export default function Page() {
  async function promote(formData: FormData) {
    'use server';
    await db.user.update({ where: { id: String(formData.get('id')) }, data: { role: 'admin' } });
  }
  return <form action={promote}><button>Go</button></form>;
}
