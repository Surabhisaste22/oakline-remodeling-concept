import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Page not found",
  description: "That page does not exist on the Oakline Remodeling site.",
  path: "/404/",
});

export default function NotFound() {
  return (
    <section className="shell flex min-h-(--height-message) flex-col justify-center pt-28 pb-section">
      <h1 className="max-w-title-md text-display">We can&rsquo;t find that page</h1>
      <p className="mt-4 max-w-prose text-lead text-ink-soft">The address may have a typo, or the page has moved. These will get you back on track.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/projects/" className="btn btn-outline">View projects</Link>
        <Link href="/contact/" className="btn btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
