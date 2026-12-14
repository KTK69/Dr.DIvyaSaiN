import type { Metadata } from "next";
import PageWrapper from "@/components/ui/PageWrapper";
import ServicesContent from "@/components/services/ServicesContent";
import JsonLd from "@/components/JsonLd";
import ServicesPageHeader from "@/components/services/ServicesPageHeader";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import schema from "@/schema-json/services.json";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("services");
}

export default function ServicesPage() {
  return (
    <PageWrapper>
      <JsonLd data={schema} />
      <div className="pt-32 pb-16 lg:pt-24 border-b border-(--border) bg-(--bg-surface)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesPageHeader />
        </div>
      </div>

      <ServicesContent />
    </PageWrapper>
  );
}
