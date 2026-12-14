import type { Metadata } from "next";
import AboutPageContent from "@/components/about/AboutPageContent";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import schema from "@/schema-json/about.json";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("aboutUs");
}

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={schema} />
      <AboutPageContent />
    </>
  );
}
