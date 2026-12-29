// catalogue D04-074, bad form. INTENTIONAL (CWE-807): role from url params.
export default function Team({ params, searchParams }: any) {
  if (searchParams.role === 'owner' || params.team === 'staff') {
    return <p>secret</p>;
  }
  return null;
}
