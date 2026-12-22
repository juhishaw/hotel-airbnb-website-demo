import { Container } from "@/components/ui/section";
import { Photo } from "@/components/ui/photo";
import type { Dictionary } from "@/i18n/dictionaries";

export function Story({ t }: { t: Dictionary }) {
  const { story, photos } = t.content;
  return (
    <section aria-labelledby="story-title" className="py-section">
      <Container className="grid items-center gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <div className="reveal">
          <h2 id="story-title" className="text-title">
            {story.title}
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-lg text-muted">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 font-display text-xl">{story.signature}</p>
        </div>
        <Photo
          photo="story"
          alt={photos.story}
          sizes="(min-width: 768px) 40vw, 90vw"
          className="aspect-4/5 max-md:aspect-3/2"
        />
        <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-3 md:col-span-2">
          {story.facts.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-muted">{label}</dt>
              <dd className="font-display text-title leading-tight">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
