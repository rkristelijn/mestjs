// catalogue D06-058, safe form: non-session cookie, name without prefix is fine.
export function setTheme(res, theme: string) {
  res.cookie('theme', theme, { sameSite: 'lax', maxAge: 86_400_000 });
}
