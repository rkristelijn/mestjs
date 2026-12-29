// catalogue D04-074, bad form. INTENTIONAL (CWE-807): isAdmin from searchParams.
export default async function Page({ searchParams }: { searchParams: Promise<{ isAdmin?: string }> }) {
  if ((await searchParams).isAdmin === 'true') {
    return <AdminPanel />;
  }
  return <p>Forbidden</p>;
}
declare function AdminPanel(): JSX.Element;
