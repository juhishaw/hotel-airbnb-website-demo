"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { LoginState } from "@/app/[locale]/admin/actions";
import { Button } from "@/components/ui/button";
import { controlClass, Field } from "@/components/ui/field";
import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/i18n/format";

type LoginFormProps = {
  t: Dictionary["ui"]["admin"]["login"];
  demoPassword: string | null;
  action: (state: LoginState, form: FormData) => Promise<LoginState>;
};

export function LoginForm({ t, demoPassword, action }: LoginFormProps) {
  const [{ failedAttempts }, submit, pending] = useActionState(action, { failedAttempts: 0 });
  const [visible, setVisible] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // Return to the field after each failed attempt; its error is read out with it.
  useEffect(() => {
    if (failedAttempts > 0) input.current?.focus();
  }, [failedAttempts]);

  return (
    <form action={submit} className="mt-8 grid gap-5">
      <Field
        id="password"
        label={t.password}
        hint={demoPassword ? interpolate(t.demoHint, { password: demoPassword }) : undefined}
        error={failedAttempts > 0 ? t.error : undefined}
      >
        {(control) => (
          <input
            {...control}
            ref={input}
            name="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            required
            className={controlClass}
          />
        )}
      </Field>
      <label htmlFor="show-password" className="flex min-h-target items-center gap-3">
        <input
          id="show-password"
          type="checkbox"
          checked={visible}
          onChange={(event) => setVisible(event.target.checked)}
          className="size-5 accent-(--accent)"
        />
        {t.show}
      </label>
      <Button type="submit" aria-disabled={pending}>
        {t.submit}
      </Button>
    </form>
  );
}
