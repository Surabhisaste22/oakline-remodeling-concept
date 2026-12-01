import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PlainHero } from "@/components/PageHero";
import { Testimonials } from "@/components/Testimonials";
import { Title } from "@/components/Title";
import { featuredReviews, reviews } from "@/content/reviews";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Homeowner reviews",
  description: "What homeowners in Hyde Park, Tarrytown, Round Rock and other Austin-area neighborhoods say about remodeling with Oakline. Sample reviews for a concept site.",
  path: "/reviews/",
  image: "livingDining",
});

export default function ReviewsPage() {
  return (
    <>
      <PlainHero
        crumbs={[{ label: "Reviews" }]}
        title="What homeowners say"
        intro="Kitchens, baths and additions, including the parts that ran late or needed a second try. These are sample reviews written for this concept site."
      />
      <Testimonials items={featuredReviews.slice(0, 4)} />
      <section className="shell grid gap-8 py-section lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Title text="Twelve recent *jobs*" className="max-w-title-xs text-heading" />
            <p className="mt-4 max-w-narrow text-ink-soft">Newest first, with the neighborhood and the kind of work.</p>
          </div>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {reviews.map((review) => (
            <li key={review.id} className="border-t border-line py-10 first:border-t-0 first:pt-0">
              <figure>
                <blockquote className="max-w-prose text-lead">{review.quote}</blockquote>
                <figcaption className="mt-4 text-small text-ink-soft">
                  <span className="font-medium text-ink">{review.name}</span>
                  <br />
                  {review.project} in{" "}
                  <Link href={`/areas/${review.area}/`} className="link text-ink">{review.neighborhood}</Link>, {review.date}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
