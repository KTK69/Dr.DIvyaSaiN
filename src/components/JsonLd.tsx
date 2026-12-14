// Server component that prints one JSON-LD <script> block.
// Usage in app/layout.tsx (sitewide):
//   import sitewide from "@/schema-json/00-sitewide-root-layout.json";
//   <JsonLd data={sitewide} />   (place inside <body>, before {children})
// Usage in a page, e.g. app/services/cosmetic/rhinoplasty/page.tsx:
//   import schema from "@/schema-json/service-rhinoplasty.json";
//   <JsonLd data={schema} />
// For dynamic blog routes, load `blog-${slug}.json` or generate it from your CMS with the same structure.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
