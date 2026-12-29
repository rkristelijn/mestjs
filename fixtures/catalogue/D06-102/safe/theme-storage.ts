// catalogue D06-102, safe form: localStorage holds only a UI preference.
export function saveTheme(theme: string) {
  localStorage.setItem('theme', theme);
  localStorage.setItem('token_help_seen', 'true');
}
