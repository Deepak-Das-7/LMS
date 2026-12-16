interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely embeds Schema.org JSON-LD structured data in Server/Client components,
 * escaping "<" characters to prevent script tag termination.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
