"use client";

import { useSearchParams } from "next/navigation";
import { isIsoDate, today } from "@/lib/dates";
import type { Selection } from "@/lib/stay-selection";
import { getStay, stays, type StayId } from "../../../site.config";

export type Step = "dates" | "details" | "payment";
export const steps: Step[] = ["dates", "details", "payment"];

type Changes = { stay?: StayId; guests?: number; step?: Step; selection?: Selection };

/**
 * The booking lives in the URL. That makes the browser's Back button, refresh, sharing a link and
 * switching language all work without extra code.
 */
export function useBookingParams() {
  const params = useSearchParams();
  return { ...readParams(params), update };
}

/**
 * The selection as of this instant. React applies URL changes slightly later, so two quick
 * clicks on the calendar would otherwise both start from the same old selection.
 */
export const getLatestSelection = (): Selection => readParams(new URLSearchParams(window.location.search)).selection;

function readParams(params: Pick<URLSearchParams, "get">) {
  const stay = getStay(params.get("stay")) ?? stays[0];
  const guests = Math.min(Math.max(1, Math.floor(Number(params.get("guests"))) || 2), stay.maxGuests);
  const step = steps.find((name) => name === params.get("step")) ?? "dates";

  const from = params.get("from");
  const to = params.get("to");
  const checkIn = isIsoDate(from) && from >= today() ? from : undefined;
  const checkOut = checkIn && isIsoDate(to) && to > checkIn ? to : undefined;

  return { stay, guests, step, selection: { checkIn, checkOut } as Selection };
}

function update({ stay, guests, step, selection }: Changes) {
  const url = new URL(window.location.href);
  const set = (key: string, value: string | number | undefined) =>
    value === undefined ? url.searchParams.delete(key) : url.searchParams.set(key, String(value));

  if (stay) set("stay", stay);
  if (guests) set("guests", guests);
  if (selection) {
    set("from", selection.checkIn);
    set("to", selection.checkOut);
  }
  if (step) {
    set("step", step);
    window.history.pushState(null, "", url); // A new step is a new Back-button entry.
  } else {
    window.history.replaceState(null, "", url);
  }
}
