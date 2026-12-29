// catalogue D10-067, safe form: authorize failure returns 403 and stops processing.
export async function deleteUser(req: Request, res: Response) {
  try {
    await authorize(req.user, 'users:delete');
  } catch {
    return res.sendStatus(403);
  }
  await db.users.delete(req.params.id);
  res.sendStatus(204);
}
