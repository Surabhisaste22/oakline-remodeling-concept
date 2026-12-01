import Image from "next/image";
import { getPhoto, photoUrl, type PhotoKey } from "@/content/images";

type Props = {
  photo: PhotoKey;
  /** Shape or position classes for the frame, e.g. "aspect-photo". */
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Width / height to ask the CDN for. Omit to let CSS cover-crop the original. */
  ratio?: number;
  decorative?: boolean;
  imageClassName?: string;
};

export function Picture({ photo, className = "", sizes, priority, ratio, decorative, imageClassName = "" }: Props) {
  const { alt, position } = getPhoto(photo);
  const positioned = /(^|\s)(absolute|fixed)(\s|$)/.test(className);
  return (
    <div className={`overflow-hidden bg-sand ${positioned ? "" : "relative"} ${className}`}>
      <Image
        src={photoUrl(photo, ratio)}
        alt={decorative ? "" : alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className={`object-cover ${position === "top" ? "object-top" : ""} ${imageClassName}`}
      />
    </div>
  );
}
