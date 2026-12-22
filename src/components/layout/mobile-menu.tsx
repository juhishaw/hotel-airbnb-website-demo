"use client";

import { Menu, X } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** A native modal dialog: the browser handles focus trapping, Escape and returning focus. */
export function MobileMenu({
  label,
  closeLabel,
  children,
}: {
  label: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="grid size-target place-items-center rounded-full hover:bg-surface-alt"
      >
        <Menu aria-hidden className="size-6" />
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,100vw)] overflow-y-auto bg-bg p-gutter text-text shadow-float"
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === dialog.current || target.closest("a")) dialog.current?.close();
        }}
      >
        <div className="flex justify-end">
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => dialog.current?.close()}
            className="grid size-target place-items-center rounded-full hover:bg-surface-alt"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>
        {children}
      </dialog>
    </div>
  );
}
