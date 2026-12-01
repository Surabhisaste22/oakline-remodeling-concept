import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Title } from "@/components/Title";
import { faqs } from "@/content/faqs";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Remodeling services in Austin, TX",
  description: "Kitchen, bathroom, whole-home, basement, addition and design services from one design-build studio in Austin, Texas.",
  path: "/services/",
  image: "kitchenNavy",
});

export default function ServicesPage() {
  return (
    <>
      <section className="shell pt-28 pb-section lg:pt-36">
        <Breadcrumbs items={[{ label: "Services" }]} className="text-ink-soft" />
        <div className="mt-6 mb-block grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-display lg:col-span-7">Remodeling services in Austin</h1>
          <p className="max-w-prose text-lead text-ink-soft lg:col-span-5">
            Six kinds of work, handled the same way: measured drawings, an itemized quote, permits in our name and one project lead on site.
          </p>
        </div>
        <Title text="Choose a *service*" className="mb-6 text-title" />
        <ServiceIndex />
      </section>

      <section className="bg-sand py-section">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Title text="Not sure where to *start*?" className="max-w-title-sm text-heading lg:col-span-5" />
          <div className="max-w-prose lg:col-span-6 lg:col-start-7">
            <p className="text-lead">Start with the free visit. We walk the rooms with you and say which of these it really is, including when the answer is a smaller job than you expected.</p>
            <p className="mt-4 text-ink-soft">If you want layouts on paper before deciding anything, the design consultation is built for that.</p>
          </div>
        </div>
      </section>

      <FaqSection items={faqs.slice(0, 5)} />
      <CtaBand photo="livingBeams" />
    </>
  );
}
