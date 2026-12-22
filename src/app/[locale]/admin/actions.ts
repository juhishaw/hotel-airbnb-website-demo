"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { localePath, type Locale } from "@/i18n/config";
import { createSession, isCorrectPassword, SESSION_COOKIE, SESSION_SECONDS } from "@/lib/auth";

export type LoginState = { failedAttempts: number };

export async function login(locale: Locale, state: LoginState, form: FormData): Promise<LoginState> {
  if (!isCorrectPassword(String(form.get("password") ?? ""))) {
    return { failedAttempts: state.failedAttempts + 1 };
  }
  (await cookies()).set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_SECONDS,
    path: "/",
  });
  redirect(localePath(locale, "/admin"));
}

export async function logout(locale: Locale) {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(localePath(locale, "/admin/login"));
}
