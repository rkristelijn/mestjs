// catalogue D04-041, safe form: query value checked against fixed same-origin set.
const params = new URLSearchParams(location.search);
const next = params.get('next');
const allowed = ['/home', '/profile'];
window.location = allowed.includes(next) ? next : '/home';
