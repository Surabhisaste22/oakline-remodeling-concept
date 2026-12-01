import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PlainHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { formatDate, posts } from "@/content/posts";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Remodeling journal",
  description: "Plain advice on remodeling in Austin: slab kitchens, shower waterproofing, additions, counters, change orders and living at home during work.",
  path: "/blog/",
  image: "kitchenWood",
});

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <PlainHero crumbs={[{ label: "Journal" }]} title="The remodeling journal" intro="Practical notes from the studio, for the decisions that come up on nearly every job." />
      <section className="shell pb-block">
        <Title text="The latest *note*" className="mb-6 text-title" />
        <Link href={`/blog/${first.slug}/`} className="group grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Picture photo={first.cover} className="aspect-photo rounded-media lg:col-span-8 lg:aspect-landscape" sizes="(min-width: 1024px) 65vw, 100vw" priority />
          <div className="lg:col-span-4">
            <p className="text-small text-ink-soft">
              <time dateTime={first.date}>{formatDate(first.date)}</time>, {first.readMinutes} minute read
            </p>
            <h3 className="mt-2 text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline lg:text-quote">{first.title}</h3>
            <p className="mt-3 max-w-prose text-ink-soft">{first.excerpt}</p>
          </div>
        </Link>
      </section>
      <section className="shell pb-section">
        <Title text="Earlier *notes*" className="mb-6 text-title" />
        <ul>
          {rest.map((post) => (
            <li key={post.slug} className="border-t border-line last:border-b">
              <Link href={`/blog/${post.slug}/`} className="group -mx-3 px-3 grid grid-cols-[1fr_6rem] items-center gap-x-4 gap-y-2 py-6 transition-colors hover:bg-paper active:bg-sand sm:grid-cols-[1fr_11rem] lg:grid-cols-[12rem_1fr_14rem] lg:gap-x-8">
                <p className="col-span-2 text-small text-ink-soft lg:col-span-1 lg:self-start">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <div>
                  <h3 className="text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{post.title}</h3>
                  <p className="mt-2 hidden max-w-prose text-ink-soft sm:block">{post.excerpt}</p>
                </div>
                <Picture photo={post.cover} ratio={4 / 3} decorative className="aspect-square rounded-field sm:aspect-photo" sizes="14rem" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
