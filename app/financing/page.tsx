import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { PlainHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { faqs } from "@/content/faqs";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Financing and FAQ",
  description: "How remodeling payments are scheduled, common ways homeowners pay for projects, and answers on cost, timeline, permits, change orders and warranty.",
  path: "/financing/",
  image: "kitchenSink",
});

const routes: [string, string, string][] = [
  ["Savings", "No interest and no application. Keep a separate contingency, especially for an older house.", "Ask yourself what you want left over afterward."],
  ["Home equity loan or line of credit", "Borrowing against the value in your home, through a bank or credit union. Your house secures the debt.", "Ask about closing costs, whether the rate can change and how long approval takes."],
  ["Renovation refinance", "Rolls project costs into a new mortgage. It involves appraisal and more paperwork, so start early.", "Ask how funds are released to the work and when."],
  ["Unsecured personal loan", "Does not use your home as collateral and can be quicker. Terms depend heavily on credit.", "Ask for the total repaid over the whole term, not only the monthly figure."],
  ["Phasing the work", "Design everything once, then build in stages as the budget allows.", "Ask which parts must happen together to avoid redoing work."],
];

export default function FinancingPage() {
  return (
    <>
      <PlainHero
        crumbs={[{ label: "Financing and FAQ" }]}
        title="Paying for a remodel"
        intro="How our payments are scheduled, the usual ways homeowners fund a project and straight answers to the questions we hear most."
      />

      <section className="shell pb-section">
        <Picture photo="kitchenSink" className="aspect-photo rounded-media lg:aspect-cinema" sizes="(min-width: 1280px) 80rem, 100vw" priority />
        <div className="mt-section grid gap-8 lg:grid-cols-12">
          <Title text="Payments follow *progress*" className="max-w-title-sm text-heading lg:col-span-5" />
          <div className="max-w-prose space-y-4 text-lead lg:col-span-6 lg:col-start-7">
            <p>Your contract lists a deposit, a series of payments tied to milestones you can see, and a final payment after the walkthrough.</p>
            <p>Design is agreed and billed on its own, so you can finish it and decide about construction with the full picture in front of you.</p>
          </div>
        </div>
      </section>

      <section className="bg-sand py-section">
        <div className="shell">
          <Title text="Common ways to *pay*" className="text-heading" />
          <p className="mt-4 max-w-prose">
            Oakline is not a lender and does not give financial advice. This is general information to help you prepare questions for your bank, credit union or financial adviser.
          </p>
          <ul className="mt-block">
            {routes.map(([name, body, ask]) => (
              <li key={name} className="grid gap-3 border-t border-control/40 py-8 lg:grid-cols-12 lg:gap-8">
                <h3 className="text-title lg:col-span-4">{name}</h3>
                <p className="max-w-prose lg:col-span-4">{body}</p>
                <p className="max-w-prose text-ink-soft lg:col-span-4">{ask}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="faq">
        <FaqSection
          title="Questions, *answered*"
          items={faqs}
          note={<p>Something else on your mind? <Link href="/contact/" className="link">Send us the question</Link>.</p>}
        />
      </div>
      <CtaBand />
    </>
  );
}
