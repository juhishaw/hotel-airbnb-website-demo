import { Mail, Phone, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-button";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import type { Dictionary } from "@/i18n/dictionaries";
import { phoneLink, whatsappLink } from "@/lib/whatsapp";
import { site } from "../../../site.config";

export function FaqAndContact({ t }: { t: Dictionary }) {
  const { faq, contact } = t.content;
  const { home, whatsapp, common } = t.ui;

  return (
    <div className="border-t border-border py-section">
      <Container className="grid gap-16 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <section id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-title">
            {faq.title}
          </h2>
          <div className="mt-8 border-t border-border">
            {faq.items.map(({ q, a }) => (
              <details key={q} className="group border-b border-border">
                <summary className="flex min-h-target list-none items-center justify-between gap-4 rounded-control py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  <h3 className="font-body text-lg leading-snug font-semibold">{q}</h3>
                  <Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-prose pb-5 text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="self-start rounded-card bg-surface p-6 shadow-card sm:p-8 lg:sticky lg:top-28"
        >
          <h2 id="contact-title" className="text-title">
            {contact.title}
          </h2>
          <p className="mt-3 text-muted">{contact.text}</p>
          <ul className="mt-6 grid gap-3">
            <li>
              <a
                href={whatsappLink(contact.whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className={buttonClass("primary", "w-full")}
              >
                <WhatsAppIcon className="size-5" />
                {whatsapp.label}
                <span className="sr-only">({common.newTab})</span>
              </a>
            </li>
            <li>
              <a href={phoneLink} className={buttonClass("secondary", "w-full")}>
                <Phone aria-hidden className="size-5" />
                <span className="sr-only">{home.call} </span>
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className={buttonClass("secondary", "w-full")}>
                <Mail aria-hidden className="size-5" />
                <span className="sr-only">{home.email} </span>
                <span className="break-all">{site.contact.email}</span>
              </a>
            </li>
          </ul>
        </section>
      </Container>
    </div>
  );
}
