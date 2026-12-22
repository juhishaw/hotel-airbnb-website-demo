import { site } from "../../site.config";

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const phoneLink = `tel:${site.contact.phone}`;
