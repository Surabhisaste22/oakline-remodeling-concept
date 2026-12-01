import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PlainHero } from "@/components/PageHero";
import { Title } from "@/components/Title";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contact and free estimate",
  description: "Request a free remodeling consultation with Oakline in Austin, TX, or call the studio on weekdays.",
  path: "/contact/",
  image: "livingTaupe",
});

export default function ContactPage() {
  return (
    <>
      <PlainHero
        crumbs={[{ label: "Contact" }]}
        title="Get a free estimate"
        intro="Tell us about the house and what is not working. The first step is a free visit of about 90 minutes."
      />
      <section className="shell grid gap-block pb-section lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Title text="About your *project*" className="mb-6 text-title" />
          <ContactForm />
        </div>
        <aside aria-label="Contact details" className="self-start rounded-media bg-sand p-6 md:p-8 lg:col-span-4 lg:col-start-9">
          <Title text="Rather *talk*?" className="text-title" />
          <p className="mt-3">
            <a href={site.phoneHref} className="link link-block text-title">{site.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="link link-block">{site.email}</a>
          </p>
          <dl className="mt-6 space-y-4 border-t border-control/40 pt-6">
            <div>
              <dt className="font-medium">Hours</dt>
              <dd className="text-ink-soft">{site.hours}</dd>
            </div>
            <div>
              <dt className="font-medium">Studio</dt>
              <dd className="text-ink-soft">{site.studio}</dd>
            </div>
            <div>
              <dt className="font-medium">What happens next</dt>
              <dd className="text-ink-soft">We reply within two business days to set a visit time or to ask a question about the work.</dd>
            </div>
          </dl>
        </aside>
      </section>
      <div className="border-t border-line">
        <FaqSection title="Before you *write*" items={[faqs[6], faqs[0], faqs[1]]} />
      </div>
      <CtaBand title="Prefer to start with a *call*?" />
    </>
  );
}
