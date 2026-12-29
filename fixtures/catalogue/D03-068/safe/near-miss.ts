// catalogue D03-068, safe form: unsafe false, and unsafe: true on an unrelated helper.
import ser from 'serialize-javascript';
import { configure } from './config';

configure({ unsafe: true });

export const render = (data: unknown): string =>
  `<script>var d = ${ser(data, { unsafe: false })};</script>`;
