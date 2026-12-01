"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { headerNav, moreNav, site } from "@/content/site";
import { Logo } from "./Logo";

/** Routes whose first screen is a photograph, so the header starts light-on-dark. */
const photoRoutes = [/^\/$/, /^\/services\/[^/]+\/$/, /^\/areas\/[^/]+\/$/, /^\/about\/$/];

export function Header() {
  const pathname = usePathname() ?? "/";
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const [scrolled, setScrolled] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Tying "open" to the path closes the menu automatically after navigation.
  const open = openOn === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  const overPhoto = photoRoutes.some((route) => route.test(path)) && !scrolled && !open;
  const isHome = path === "/";
  const current = (href: string) => (path.startsWith(href) ? ("page" as const) : undefined);
  const Icon = open ? X : Menu;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        overPhoto ? "on-dark border-transparent text-white" : "border-line bg-cream text-ink"
      }`}
    >
      <div className={`shell grid grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr] ${scrolled ? "py-2" : "py-3 lg:py-5"}`}>
        <Logo className="justify-self-start" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className={`flex gap-1 rounded-pill p-1 ${overPhoto ? "bg-white/15 backdrop-blur-md" : "bg-sand/70"}`}>
            {headerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  className={`flex min-h-tap items-center rounded-pill px-5 text-small font-medium transition-colors active:translate-y-px ${
                    overPhoto ? "hover:bg-white/20 aria-[current=page]:bg-white/25" : "hover:bg-paper aria-[current=page]:bg-paper"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <a href={site.phoneHref} className="hidden min-h-tap items-center gap-2 px-3 text-small font-medium whitespace-nowrap md:inline-flex">
            <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="link">{site.phoneDisplay}</span>
          </a>
          <Link
            href={isHome ? "/services/" : "/contact/"}
            className={`btn whitespace-nowrap max-sm:hidden lg:max-xl:px-4 ${overPhoto ? "btn-light" : "btn-primary"}`}
          >
            {isHome ? "Explore Services" : "Get a Quote"}
          </Link>
          <a href={site.phoneHref} className="grid size-11 place-items-center rounded-pill md:hidden" aria-label={`Call ${site.phoneDisplay}`}>
            <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-pill lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : path)}
          >
            <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="site-menu" aria-label="Menu" className="h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line bg-cream pb-32 lg:hidden">
          <ul className="shell py-4">
            {[{ href: "/", label: "Home" }, ...headerNav, ...moreNav].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={(item.href === "/" ? path === "/" : path.startsWith(item.href)) ? "page" : undefined}
                  className="flex min-h-14 items-center text-title aria-[current=page]:text-terracotta-ink"
                  onClick={() => setOpenOn(null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
