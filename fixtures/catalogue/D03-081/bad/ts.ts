// catalogue D03-081, bad form. INTENTIONAL (CWE-79): .html() with template string.
import $ from 'jquery';

export function show(name: string): void {
  $('#greeting')
    .html(`<b>${name}</b>`);
}
