// catalogue D08-063, bad form. INTENTIONAL (CWE-200): inline server action closes over secret.
export default function Page({ record }) {
  const apiKey = process.env.API_KEY;
  async function save() {
    'use server';
    await send(apiKey, record);
  }
  return <form action={save} />;
}
