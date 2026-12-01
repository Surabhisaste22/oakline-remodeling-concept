import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";

export function MobileBar() {
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-bar md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={site.phoneHref} className="btn btn-outline text-ink">
          <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
          Call
        </a>
        <Link href="/contact/" className="btn btn-primary">
          Free Estimate
        </Link>
      </div>
    </nav>
  );
}
