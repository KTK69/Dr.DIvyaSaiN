import PageWrapper from "@/components/ui/PageWrapper";
import TestimonialsPageHeader from "@/components/testimonials/TestimonialsPageHeader";
import TestimonialsContent from "@/components/testimonials/TestimonialsContent";

export default function TestimonialsPageContent() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-16 lg:pt-24 border-b border-(--border) bg-(--bg-surface)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsPageHeader />
        </div>
      </div>

      <TestimonialsContent />
    </PageWrapper>
  );
}
