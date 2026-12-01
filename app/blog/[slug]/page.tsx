import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Picture } from "@/components/Picture";
import { Title } from "@/components/Title";
import { formatDate, getPost, posts } from "@/content/posts";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}/`, image: post.cover });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const service = getService(post.service)!;
  const index = posts.findIndex((p) => p.slug === post.slug);
  const more = [1, 2, 3].map((offset) => posts[(index + offset) % posts.length]);

  return (
    <>
      <article>
        <header className="shell pt-28 lg:pt-36">
          <Breadcrumbs items={[{ label: "Journal", href: "/blog/" }, { label: post.title }]} className="text-ink-soft" />
          <div className="mt-6 lg:ml-[16.666%]">
            <h1 className="max-w-title-lg text-display">{post.title}</h1>
            <p className="mt-4 text-small text-ink-soft">
              <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMinutes} minute read
            </p>
          </div>
          <Picture photo={post.cover} className="mt-block aspect-photo rounded-media lg:aspect-cinema" sizes="(min-width: 1280px) 80rem, 100vw" priority />
        </header>

        <div className="shell py-section">
          <div className="max-w-prose lg:ml-[25%]">
            <p className="text-lead">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <Title text={section.heading} className="text-title" />
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4">{paragraph}</p>
                ))}
              </section>
            ))}
            <p className="mt-12 border-t border-line pt-6">
              Planning something like this? See how we approach{" "}
              <Link href={`/services/${service.slug}/`} className="link">{service.name.toLowerCase()}</Link>.
            </p>
          </div>
        </div>
      </article>

      <section className="bg-sand py-block">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <Title text="Keep *reading*" className="text-heading lg:col-span-4" />
          <ul className="lg:col-span-8">
            {more.map((other) => (
              <li key={other.slug} className="border-t border-control/40 last:border-b">
                <Link href={`/blog/${other.slug}/`} className="group -mx-3 px-3 block py-5 transition-colors hover:bg-paper active:bg-cream">
                  <span className="block text-title decoration-terracotta decoration-1 underline-offset-4 group-hover:underline">{other.title}</span>
                  <span className="mt-1 block text-ink-soft">{other.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
