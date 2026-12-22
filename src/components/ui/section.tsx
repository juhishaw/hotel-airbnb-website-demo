import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-(--container-width) px-gutter", className)}>{children}</div>;
}

type SectionProps = {
  /** Used as the anchor, and to link the section to its heading */
  id: string;
  title: string;
  text?: string;
  tone?: "plain" | "alt";
  children: ReactNode;
};

/** A page section: a landmark named by its own h2. */
export function Section({ id, title, text, tone = "plain", children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-section", tone === "alt" && "bg-surface-alt")}>
      <Container>
        <div className="reveal mb-10 max-w-2xl md:mb-14">
          <h2 id={headingId} className="text-title">
            {title}
          </h2>
          {text && <p className="mt-4 text-lg text-muted">{text}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
