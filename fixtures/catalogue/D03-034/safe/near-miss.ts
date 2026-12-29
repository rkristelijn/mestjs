// catalogue D03-034, safe form: escaped ejs tag, textContent sink, innerHTML only mentioned.
import ejs from 'ejs';

export const tpl = ejs.render('<div><%= profile.about %></div>', { profile });
// never assign to innerHTML; use textContent
export function paint(el: HTMLElement, about: string): void {
  el.textContent = about;
}
