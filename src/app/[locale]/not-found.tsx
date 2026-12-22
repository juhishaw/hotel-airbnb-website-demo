import { locale as getLocale } from "next/root-params";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { defaultLocale, localePath } from "@/i18n/config";
import { getPageI18n } from "@/i18n/dictionaries";

/** Next.js passes no params to this file, so the language comes from the root param. */
export default async function NotFound() {
  const { locale, t } = await getPageI18n(getLocale().then((locale) => ({ locale: locale ?? defaultLocale })));
  const { title, text, action } = t.ui.notFound;

  return (
    <Container className="py-section">
      <h1 className="text-display">{title}</h1>
      <p className="mt-4 text-lg text-muted">{text}</p>
      <ButtonLink href={localePath(locale, "/")} className="mt-8">
        {action}
      </ButtonLink>
    </Container>
  );
}
