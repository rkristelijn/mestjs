// catalogue D04-006, safe form: render only reads, logout is a server action.
import { cookies } from 'next/headers';

async function logout() {
  'use server';
  cookies().delete('session');
}

export default async function Page() {
  return <form action={logout}><button>Logout</button></form>;
}
