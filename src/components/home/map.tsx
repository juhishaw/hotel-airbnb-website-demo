"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "../../../site.config";

const { latitude, longitude } = site.location;
const SPAN = 0.12;
const embedUrl =
  "https://www.openstreetmap.org/export/embed.html" +
  `?bbox=${longitude - SPAN},${latitude - SPAN / 2},${longitude + SPAN},${latitude + SPAN / 2}` +
  `&layer=mapnik&marker=${latitude},${longitude}`;

/** Loads the map only when asked: embedded maps are heavy and track visitors. */
export function Map({ title, showLabel }: { title: string; showLabel: string }) {
  const [shown, setShown] = useState(false);

  return (
    <div className="relative aspect-4/3 overflow-hidden rounded-image bg-surface-alt">
      {shown ? (
        <iframe src={embedUrl} title={title} className="size-full border-0" ref={(frame) => frame?.focus()} />
      ) : (
        <>
          <IllustratedMap />
          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <Button onClick={() => setShown(true)}>
              <MapPin aria-hidden className="size-5" />
              {showLabel}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

function IllustratedMap() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden className="size-full" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="var(--border)" strokeWidth="1.500">
        <path d="M-10 210c60-46 92-14 140-52s74-70 132-60 88 34 150 6" />
        <path d="M-10 232c66-44 100-12 150-50s78-66 130-58 86 34 142 10" />
        <path d="M-10 254c72-42 108-10 160-48s82-62 128-56 84 34 134 14" />
        <path d="M-10 276c78-40 116-8 170-46s86-58 126-54 82 34 126 18" />
      </g>
      <path
        d="M262-10c-10 70 14 106-22 156s-20 104-54 164"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M240 146c-30-4-52-8-78-26"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="2.500"
        strokeDasharray="6 5"
      />
      <path d="M52 66c22-14 50-10 54 6s-20 26-44 22-26-18-10-28Z" fill="var(--accent-soft)" />
      <circle cx="160" cy="118" r="22" fill="var(--accent)" opacity=".18" />
      <circle cx="160" cy="118" r="9" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />
    </svg>
  );
}
