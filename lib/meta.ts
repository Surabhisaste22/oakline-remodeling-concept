import type { Metadata } from "next";
import { getPhoto, ogImage, type PhotoKey } from "@/content/images";
import { site } from "@/content/site";

/** Gives every page its own title, description and social tags. */
export function pageMeta({ title, description, path, image = "hero" }: { title: string; description: string; path: string; image?: PhotoKey }): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const images = [{ url: ogImage(image), width: 1200, height: 630, alt: getPhoto(image).alt }];
  return {
    title: { absolute: fullTitle },
    description,
    openGraph: { type: "website", siteName: site.name, locale: "en_US", title: fullTitle, description, url: path, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
