import Link from "next/link";
import { areas } from "@/content/areas";
import { services } from "@/content/services";
import { headerNav, moreNav, site } from "@/content/site";
import { Logo } from "./Logo";

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="mb-2 text-small text-sand">{title}</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-tap items-center text-small decoration-terracotta-light underline-offset-4 hover:underline active:text-terracotta-light">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const company = [...headerNav, ...moreNav]
    .filter((l) => l.href !== "/services/" && l.href !== "/areas/")
    .map((l) => ({ href: l.href as string, label: l.label as string }));
  return (
    <footer className="on-dark bg-espresso-deep pb-28 text-cream md:pb-10">
      <div className="shell grid gap-12 pt-section pb-block sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="max-w-narrow">
          <Logo />
          <p className="mt-4 text-small text-sand">{site.description}</p>
          <p className="mt-6">
            <a href={site.phoneHref} className="link link-block text-title">{site.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="link link-block text-small">{site.email}</a>
          </p>
          <p className="mt-3 text-small text-sand">{site.hours}<br />{site.studio}</p>
        </div>
        <Column title="Services" links={services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name }))} />
        <Column title="Service areas" links={[...areas.map((a) => ({ href: `/areas/${a.slug}/`, label: a.name })), { href: "/areas/", label: "All areas" }]} />
        <Column title="Company" links={company} />
      </div>
      <div className="shell">
        <div className="flex flex-col gap-2 border-t border-sand/25 pt-6 text-caption text-sand lg:flex-row lg:justify-between lg:gap-8">
          <p>Concept design. {site.name} is a fictional business made for a portfolio.</p>
          <p>{site.license}</p>
          <p>Stock photography from Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
