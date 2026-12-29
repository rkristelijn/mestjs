// catalogue D03-068, bad form. INTENTIONAL (CWE-79): aliased serializer with unsafe: true.
import ser from 'serialize-javascript';

export const render = (data: unknown): string =>
  `<script>var d = ${ser(data, {
    unsafe: true,
    isJSON: true,
  })};</script>`;
