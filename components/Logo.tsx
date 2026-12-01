import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex min-h-tap items-center gap-2 ${className}`} aria-label={`${site.name}, home`}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="currentColor" opacity="0.14" />
        <path d="M6 16.5 16 8l10 8.5M10.5 15v9h11v-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span className="text-title font-medium tracking-tight">{site.shortName}</span>
    </Link>
  );
}
