import type { Metadata } from "next";
import BeforeAfterGallery from "@/components/home/BeforeAfterGallery";
import PageWrapper from "@/components/ui/PageWrapper";
import JsonLd from "@/components/JsonLd";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import schema from "@/schema-json/before-after.json";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("beforeAfter");
}

export default function BeforeAfterPage() {
  return (
    <PageWrapper>
      <JsonLd data={schema} />
      <BeforeAfterGallery />
    </PageWrapper>
  );
}
