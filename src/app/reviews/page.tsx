import type { Metadata } from "next";
import TestimonialsPageContent from "@/components/testimonials/TestimonialsPageContent";
import JsonLd from "@/components/JsonLd";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import schema from "@/schema-json/reviews.json";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("reviews");
}

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={schema} />
      <TestimonialsPageContent />
    </>
  );
}
