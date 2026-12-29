// catalogue D04-041, safe form: fixed prefix and encoded parameter.
export function goTo(id: string) {
  window.location.href = '/items/' + encodeURIComponent(id);
}

export function openDocs() {
  window.open('https://docs.example.invalid');
}
