// catalogue D08-063, safe form: action reads secret itself, form passes only an id.
export default function Page({ id }) {
  async function save() {
    'use server';
    await send(process.env.API_KEY, id);
  }
  return <form action={save} />;
}
