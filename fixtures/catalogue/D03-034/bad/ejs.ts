// catalogue D03-034, bad form. INTENTIONAL (CWE-79): unescaped ejs tag and innerHTML sink.
import ejs from 'ejs';

export const tpl = ejs.render('<div><%- profile.about %></div>', { profile });
export function paint(el: HTMLElement, about: string): void {
  el.innerHTML = about;
}
