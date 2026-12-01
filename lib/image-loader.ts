/** Lets Unsplash's image CDN do the resizing, so the site can export statically. */
export default function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 72));
  const ratio = url.searchParams.get("ratio");
  if (ratio) {
    url.searchParams.set("h", String(Math.round(width / Number(ratio))));
    url.searchParams.delete("ratio");
  }
  url.searchParams.set("fit", "crop");
  url.searchParams.set("auto", "format");
  return url.toString();
}
