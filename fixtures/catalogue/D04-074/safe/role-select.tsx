// catalogue D04-074, safe near miss: params.role only selects content, validated by a schema.
export default function Page({ params }: any) {
  const parsed = RoleSchema.safeParse(params.role);
  return <p>{parsed.success ? 'ok' : 'unknown role'}</p>;
}
declare const RoleSchema: any;
