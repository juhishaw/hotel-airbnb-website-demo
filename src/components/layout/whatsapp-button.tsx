import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.980L2 22l5.160-1.500A9.930 9.930 0 1 0 12.040 2Zm0 1.800a8.130 8.130 0 1 1-4.350 15l-.32-.2-3.020.88.900-2.930-.21-.33a8.130 8.130 0 0 1 7-12.420Zm-3.300 4.100c-.17 0-.44.060-.67.31-.23.250-.88.860-.88 2.100s.9 2.430 1.030 2.600c.12.170 1.750 2.800 4.320 3.810 2.130.840 2.570.670 3.030.630.460-.040 1.500-.61 1.710-1.200.21-.59.21-1.100.15-1.200-.06-.11-.23-.17-.48-.3-.25-.12-1.500-.74-1.730-.82-.23-.09-.4-.13-.57.120-.17.250-.65.820-.8.990-.15.170-.3.190-.55.060-.25-.12-1.070-.39-2.040-1.250a7.600 7.600 0 0 1-1.410-1.750c-.15-.25-.02-.39.110-.51.110-.11.250-.3.380-.44.120-.15.160-.25.250-.42.080-.17.040-.32-.02-.44-.06-.13-.57-1.370-.78-1.880-.2-.49-.41-.42-.57-.43Z" />
    </svg>
  );
}

/** Floating enquiry button. Expands to show its label on wide screens. */
export function WhatsAppButton({ label, message, newTab }: { label: string; message: string; newTab: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className="guest-only no-print fixed right-4 bottom-4 z-20 flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-text px-2.5 2xl:min-h-14 2xl:px-4 font-semibold text-bg shadow-float 2xl:right-6 2xl:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only 2xl:not-sr-only">{label}</span>
      <span className="sr-only">({newTab})</span>
    </a>
  );
}
