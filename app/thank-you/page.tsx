import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Thank you",
  description: "Your estimate request form was completed. This concept site does not send or store any information.",
  path: "/thank-you/",
  image: "livingTaupe",
});

export default function ThankYouPage() {
  return (
    <section className="shell grid gap-block pt-28 pb-section lg:grid-cols-12 lg:items-center lg:pt-36">
      <div className="lg:col-span-5">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact/" }, { label: "Thank you" }]} className="text-ink-soft" />
        <h1 className="mt-6 text-display">Thank you</h1>
        <p className="mt-4 max-w-prose text-lead">Your request passed every check. Because this is a concept site, nothing was sent or saved.</p>
        <Title text="What would happen *next*" className="mt-10 text-title" />
        <p className="mt-3 max-w-prose text-ink-soft">
          A real request would get a reply within two business days to set up the free visit. To talk sooner, call{" "}
          <a href={site.phoneHref} className="link whitespace-nowrap text-ink">{site.phoneDisplay}</a>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects/" className="btn btn-primary">View projects</Link>
          <Link href="/" className="btn btn-outline">Back to home</Link>
        </div>
      </div>
      <Picture photo="livingTaupe" ratio={4 / 3} className="aspect-photo rounded-media lg:col-span-6 lg:col-start-7" sizes="(min-width: 1024px) 50vw, 100vw" priority />
    </section>
  );
}
