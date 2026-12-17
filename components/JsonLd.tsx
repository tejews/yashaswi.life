/**
 * Emits a JSON-LD <script> tag. Server-safe: rendered during SSR/CSR alike,
 * no client-side dependencies.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
