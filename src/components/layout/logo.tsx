import { cn } from "@/lib/cn";

/** Three palash leaves. The tree always grows its leaves in threes. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8 text-accent", className)} fill="currentColor">
      <path d="M16 18C10.800 14.400 11 6.500 16 2.500c5 4 5.200 11.900 0 15.500Z" />
      <path d="M14.600 19.600C9 22.500 3.600 19.500 2.500 13.600c5.900-1 11.300 1 12.100 6Z" />
      <path d="M17.400 19.600c5.600 2.900 11-.1 12.100-6-5.900-1-11.300 1-12.100 6Z" />
      <path d="M15.200 20h1.600l.5 9.500h-2.600Z" />
    </svg>
  );
}
