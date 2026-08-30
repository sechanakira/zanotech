/**
 * Renders a JSON-LD structured-data block. Server component — the script is in
 * the initial HTML so crawlers see it without executing JavaScript.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: it is our own data, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
