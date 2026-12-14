import type { Metadata } from "next";
import DoctorsTalkPageContent from "@/components/doctors-talk/DoctorsTalkPageContent";
import JsonLd from "@/components/JsonLd";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import schema from "@/schema-json/drvideo.json";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("drVideo");
}

export default function DrVideoPage() {
  return (
    <>
      <JsonLd data={schema} />
      <DoctorsTalkPageContent />
    </>
  );
}
