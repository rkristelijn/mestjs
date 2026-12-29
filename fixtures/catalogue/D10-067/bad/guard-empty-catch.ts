// catalogue D10-067, bad form. INTENTIONAL (CWE-636): authorize failure swallowed, action still runs.
export async function deleteUser(req: Request, res: Response) {
  try {
    await authorize(req.user, 'users:delete');
  } catch {}
  await db.users.delete(req.params.id);
  res.sendStatus(204);
}
