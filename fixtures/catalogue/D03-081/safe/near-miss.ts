// catalogue D03-081, safe form: html getter, empty string and null are exempt.
import $ from 'jquery';

export function reset(): string {
  $('#a').html('');
  $('#b').html(null);
  $('#c').html('<hr>');
  return $('#d').html();
}
