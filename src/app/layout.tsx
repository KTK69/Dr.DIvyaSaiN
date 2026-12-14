import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";
import JsonLd from "@/components/JsonLd";
import { SiteContentProvider } from "@/components/site/SiteContentProvider";
import { getStoredSiteContent } from "@/lib/site-content-store";
import sitewide from "@/schema-json/00-sitewide-root-layout.json";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getStoredSiteContent();
  const { siteSeo } = content;

  return {
    metadataBase: new URL("https://drdivyaplasticsurgeon.com"),
    title: {
      default: siteSeo.titleDefault,
      template: siteSeo.titleTemplate,
    },
    description: siteSeo.description,
    keywords: siteSeo.keywords,
    openGraph: {
      type: siteSeo.openGraph.type,
      locale: siteSeo.openGraph.locale,
      siteName: siteSeo.openGraph.siteName,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialEnvelope = await getStoredSiteContent();

  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DF5TQCEYCB"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DF5TQCEYCB');
          `}
        </Script>
      </head>
      <body>
        <JsonLd data={sitewide} />
        <SiteContentProvider initialEnvelope={initialEnvelope}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </SiteContentProvider>
      </body>
    </html>
  );
}
