// catalogue D01-092, safe form: noent true but on a constant document.
import { parseXml } from 'libxmljs2';

const TEMPLATE = '<root><item>fixed</item></root>';
export function load() {
  return parseXml(TEMPLATE, { noent: true }).toString();
}
