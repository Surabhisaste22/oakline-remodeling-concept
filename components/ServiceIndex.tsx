import Link from "next/link";
import { services } from "@/content/services";
import { Picture } from "./Picture";

/** Editorial index of services. Pointer and keyboard users get a photo on the active row. */
export function ServiceIndex() {
  return (
    <ol className="border-t border-line">
      {services.map((service, i) => (
        <li key={service.slug} className="relative border-b border-line hover:z-10 focus-within:z-10">
          <Link
            href={`/services/${service.slug}/`}
            className="group -mx-3 px-3 grid grid-cols-[2.25rem_1fr_5.5rem] items-center gap-x-4 py-6 transition-colors hover:bg-paper active:bg-sand md:grid-cols-[4rem_1fr_9rem] lg:grid-cols-[3rem_minmax(0,1fr)_minmax(0,15rem)_14rem] lg:gap-x-8 xl:grid-cols-[5rem_minmax(0,1fr)_18rem_17rem] lg:py-10"
          >
            <span className="self-start pt-1 text-small text-ink-soft tabular-nums group-hover:text-terracotta-ink lg:self-center lg:pt-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <h3 className="text-title xl:text-quote">{service.name}</h3>
              <span className="mt-2 block text-small text-ink-soft lg:hidden">{service.summary}</span>
            </span>
            <span className="hidden max-w-narrow text-ink-soft lg:block">{service.summary}</span>
            {/* On desktop the photo is out of flow and appears on hover or focus; smaller screens always show it. */}
            <span className="relative block aspect-square md:aspect-photo lg:aspect-auto lg:self-stretch">
              <span className="absolute inset-0 lg:top-1/2 lg:bottom-auto lg:aspect-photo lg:-translate-y-1/2 pointer-events-none">
                <Picture
                  photo={service.photo}
                  ratio={4 / 3}
                  decorative
                  sizes="(min-width: 1024px) 17rem, 9rem"
                  className="absolute inset-0 rounded-field lg:rounded-media lg:opacity-0 lg:shadow-lift lg:scale-95 lg:transition-[opacity,scale] lg:duration-(--duration-medium) lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-visible:scale-100 lg:group-focus-visible:opacity-100"
                />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
