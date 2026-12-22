"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Photo } from "@/components/ui/photo";
import type { Locale } from "@/i18n/config";
import { formatNumber, interpolate } from "@/i18n/format";
import { cn } from "@/lib/cn";
import { photos, type PhotoKey } from "../../../site.config";

type GalleryProps = {
  locale: Locale;
  items: { photo: PhotoKey; alt: string }[];
  labels: {
    openPhoto: string;
    previousPhoto: string;
    nextPhoto: string;
    photoPosition: string;
    galleryDialog: string;
    close: string;
  };
};

const controlClass = "grid size-12 place-items-center rounded-full bg-surface text-text shadow-float";

export function Gallery({ locale, items, labels }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? null : items[openIndex];

  const open = (index: number) => {
    setOpenIndex(index);
    dialog.current?.showModal();
  };
  const move = (step: number) =>
    setOpenIndex((index) => (index === null ? null : (index + step + items.length) % items.length));

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map(({ photo, alt }, index) => {
          const large = index === 0;
          return (
            <li key={photo} className={cn(large && "col-span-2 md:row-span-2")}>
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={interpolate(labels.openPhoto, { description: alt })}
                className="group block size-full rounded-image"
              >
                <Photo
                  photo={photo}
                  alt=""
                  sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className={cn("size-full", large ? "aspect-4/3 md:aspect-auto" : "aspect-square")}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={labels.galleryDialog}
        onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        className="m-auto w-[min(72rem,94vw)] max-w-none rounded-card bg-surface p-3 text-text shadow-float md:p-5"
      >
        {current && openIndex !== null && (
          <figure>
            <div className="relative h-[min(70vh,44rem)] overflow-hidden rounded-image bg-surface-alt">
              <Image
                key={current.photo}
                src={photos[current.photo]}
                alt={current.alt}
                fill
                sizes="94vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center gap-3">
              <div aria-live="polite" className="min-w-48 flex-1">
                <p>{current.alt}</p>
                <p className="text-sm text-muted">
                  {interpolate(labels.photoPosition, {
                    current: formatNumber(locale, openIndex + 1),
                    total: formatNumber(locale, items.length),
                  })}
                </p>
              </div>
              <button type="button" aria-label={labels.previousPhoto} onClick={() => move(-1)} className={controlClass}>
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <button type="button" aria-label={labels.nextPhoto} onClick={() => move(1)} className={controlClass}>
                <ChevronRight aria-hidden className="size-6" />
              </button>
              <button
                type="button"
                aria-label={labels.close}
                onClick={() => dialog.current?.close()}
                className={controlClass}
              >
                <X aria-hidden className="size-6" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
