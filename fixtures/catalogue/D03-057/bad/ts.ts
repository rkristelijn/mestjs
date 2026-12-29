// catalogue D03-057, bad form. INTENTIONAL (CWE-79): escapeMarkup assigned false on jQuery tmpl.
import $ from 'jquery';

export function setup(): void {
  $.tmpl.escapeMarkup = false;
  $.tmpl.cache = {};
}
