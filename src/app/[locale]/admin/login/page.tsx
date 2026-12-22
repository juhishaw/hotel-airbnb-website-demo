import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { Container } from "@/components/ui/section";
import { getPageI18n } from "@/i18n/dictionaries";
import { demoPasswordHint } from "@/lib/auth";
import { login } from "../actions";

type Props = PageProps<"/[locale]/admin/login">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await getPageI18n(params);
  return { title: t.ui.admin.login.title, robots: { index: false } };
}

export default async function LoginPage({ params }: Props) {
  const { locale, t } = await getPageI18n(params);
  const text = t.ui.admin.login;
  return (
    <Container className="py-section">
      <div className="mx-auto max-w-md rounded-card bg-surface p-6 shadow-float sm:p-10">
        <h1 className="text-title">{text.title}</h1>
        <p className="mt-2 text-muted">{text.text}</p>
        <LoginForm t={text} demoPassword={demoPasswordHint} action={login.bind(null, locale)} />
      </div>
    </Container>
  );
}
