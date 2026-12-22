import { Section } from "@/components/ui/section";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";

export function Reviews({ t }: { t: Dictionary }) {
  const { title, items } = t.content.reviews;
  return (
    <Section id="reviews" title={title} tone="alt">
      <ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {items.map(({ quote, name, detail }, index) => (
          <li key={name} className={cn(index === 0 && "md:col-span-2")}>
            <figure>
              <blockquote>
                <p
                  className={cn(
                    "font-display",
                    index === 0 ? "max-w-4xl text-title leading-snug" : "text-heading leading-snug",
                  )}
                >
                  “{quote}”
                </p>
              </blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold">{name}</span>
                <span className="block text-muted">{detail}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
