import { Car, Flame, Flower2, PawPrint, Sprout, UtensilsCrossed, Waves, Zap, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import type { Dictionary } from "@/i18n/dictionaries";

/** Icon names that messages/*.json can use */
const icons: Record<string, LucideIcon> = {
  pool: Waves,
  food: UtensilsCrossed,
  garden: Sprout,
  fire: Flame,
  yoga: Flower2,
  power: Zap,
  parking: Car,
  pets: PawPrint,
};

export function Amenities({ t }: { t: Dictionary }) {
  const { title, text, items } = t.content.amenities;
  return (
    <Section id="farm" title={title} text={text}>
      <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 sm:gap-y-9 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = icons[item.icon] ?? Sprout;
          return (
            <li key={item.title} className="flex gap-4 border-t border-border pt-5 sm:block">
              <Icon aria-hidden strokeWidth={1.5} className="size-7 shrink-0 text-accent" />
              <div>
                <h3 className="text-xl sm:mt-3">{item.title}</h3>
                <p className="mt-1.5 text-muted">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
