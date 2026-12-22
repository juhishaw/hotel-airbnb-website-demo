import type { Guest } from "./data/types";

export type GuestField = "name" | "email" | "phone";
export const guestFields: GuestField[] = ["name", "email", "phone"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE = /^(?:\+91|0)?([6-9]\d{9})$/;
const INTERNATIONAL = /^\+[1-9]\d{7,14}$/;

/** Returns the number in international format, or null if it isn't valid. */
export function normalizePhone(value: string): string | null {
  const compact = value.replace(/[\s().-]/g, "");
  const indian = compact.match(INDIAN_MOBILE);
  if (indian) return `+91${indian[1]}`;
  return INTERNATIONAL.test(compact) && !compact.startsWith("+91") ? compact : null;
}

/** The fields that need fixing, in page order. */
export function findInvalidFields(guest: Guest): GuestField[] {
  const valid: Record<GuestField, boolean> = {
    name: guest.name.trim().length >= 2,
    email: EMAIL.test(guest.email.trim()),
    phone: normalizePhone(guest.phone) !== null,
  };
  return guestFields.filter((field) => !valid[field]);
}
