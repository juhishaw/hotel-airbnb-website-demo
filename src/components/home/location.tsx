import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/i18n/format";
import { site } from "../../../site.config";
import { Map } from "./map";

export function Location({ t }: { t: Dictionary }) {
  const { location, brand } = t.content;
  const { home, common } = t.ui;
  const { latitude, longitude } = site.location;

  return (
    <Section id="location" title={location.title} text={location.text}>
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <Map title={interpolate(home.mapTitle, { name: brand.name })} showLabel={home.showMap} />
        <div>
          <h3 className="text-heading">{home.drivingTimes}</h3>
          <dl className="mt-4">
            {location.distances.map(({ place, time }) => (
              <div key={place} className="flex justify-between gap-6 border-b border-border py-3.5">
                <dt>{place}</dt>
                <dd className="shrink-0 font-semibold">{time}</dd>
              </div>
            ))}
          </dl>
          <address className="mt-6 text-muted not-italic">{location.address}</address>
          <ButtonLink
            variant="secondary"
            className="mt-6"
            href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            {home.directions}
            <span className="sr-only">({common.newTab})</span>
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
