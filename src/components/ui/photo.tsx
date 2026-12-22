import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";
import { photos, type PhotoKey } from "../../../site.config";

type PhotoProps = Omit<ImageProps, "src" | "alt" | "fill"> & {
  photo: PhotoKey;
  /** Pass "" only when nearby text already says what the photo shows */
  alt: string;
  sizes: string;
  /** Sets the shape, e.g. "aspect-3/2" */
  className?: string;
};

/** A cropped, lazy-loaded photo in a fixed-shape frame, so nothing moves while it loads. */
export function Photo({ photo, alt, className, ...props }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-image bg-surface-alt", className)}>
      <Image src={photos[photo]} alt={alt} fill quality={60} className="photo" {...props} />
    </div>
  );
}
