import type { Metadata } from "next";
import PageWrapper from "@/components/ui/PageWrapper";
import BlogListingClient from "@/components/blog/BlogListingClient";
import JsonLd from "@/components/JsonLd";
import { getEditablePageMetadata } from "@/lib/page-metadata";
import { getStoredSiteContent } from "@/lib/site-content-store";
import schema from "@/schema-json/blog.json";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getEditablePageMetadata("blog");
}

export default async function BlogListingPage() {
  const { content, updatedAt } = await getStoredSiteContent();

  return (
    <PageWrapper>
      <JsonLd data={schema} />
      <BlogListingClient
        serverBlogs={content.blog}
        serverBlogPage={content.blogPage}
        serverUpdatedAt={updatedAt}
      />
    </PageWrapper>
  );
}
