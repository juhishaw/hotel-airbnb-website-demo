import { StayCard } from "@/components/stays/stay-card";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { stays } from "../../../site.config";

export function StaysSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [featured, ...others] = stays;
  return (
    <Section id="stays" title={t.ui.home.staysTitle} text={t.ui.home.staysText}>
      <div className="grid gap-14 md:gap-20">
        <StayCard stay={featured} locale={locale} t={t} featured />
        <div className="grid gap-14 md:grid-cols-2 md:gap-10">
          {others.map((stay) => (
            <StayCard key={stay.id} stay={stay} locale={locale} t={t} />
          ))}
        </div>
      </div>
    </Section>
  );
}
