// catalogue D09-031, bad form. INTENTIONAL (CWE-79): raw string given to __html.
export function Article({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
