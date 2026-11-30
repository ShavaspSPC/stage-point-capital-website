// Renders one schema.org JSON-LD block. A plain <script> tag is right here:
// structured data is not executable code, so next/script adds nothing.
//
// JSON.stringify does not escape "<", so a stray "</script>" inside a string
// would break out of the tag; the replace closes that hole.

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
