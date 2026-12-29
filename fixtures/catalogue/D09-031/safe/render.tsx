// catalogue D09-031, safe form: __html gets a TrustedHTML value.
import { sanitizerPolicy } from './policy';

export function Article({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: sanitizerPolicy.createHTML(html) }} />;
}
