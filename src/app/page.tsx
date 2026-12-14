import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutPreview from "@/components/home/AboutPreview";
import AwardsStrip from "@/components/home/AwardsStrip";
import CTASection from "@/components/home/CTASection";
import JsonLd from "@/components/JsonLd";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import schema from "@/schema-json/home.json";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("home");
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={schema} />
      <HeroSection />
      <AwardsStrip />
      <AboutPreview />
      <ServicesPreview />
      <CTASection />
    </>
  );
}
