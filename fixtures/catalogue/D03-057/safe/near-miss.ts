// catalogue D03-057, safe form: other flag is false, escapeMarkup compared not assigned.
import $ from 'jquery';

export function setup(): boolean {
  $.tmpl.cache = false;
  return $.tmpl.escapeMarkup === false;
}
