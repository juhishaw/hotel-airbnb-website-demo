"use client";

import type { Locale } from "@/i18n/config";
import { formatPrice } from "@/i18n/format";
import { useRates } from "@/lib/data/use-repository";
import type { StayId } from "../../../site.config";

/** Shows the price from site.config.ts first, then any newer price set in the admin. */
export function LivePrice({ stayId, locale }: { stayId: StayId; locale: Locale }) {
  return <>{formatPrice(locale, useRates()[stayId])}</>;
}
