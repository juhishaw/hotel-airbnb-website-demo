import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Demo login: one shared password and a signed cookie.
 * Before real guest data goes behind it, set ADMIN_PASSWORD and ADMIN_SECRET, or replace this file
 * with a proper auth provider. Only the exported names are used elsewhere.
 */
export const SESSION_COOKIE = "admin-session";
export const SESSION_SECONDS = 60 * 60 * 8;

const DEMO_PASSWORD = "palash-demo";
const password = process.env.ADMIN_PASSWORD ?? DEMO_PASSWORD;
const secret = process.env.ADMIN_SECRET ?? "demo-secret-change-me";

/** Shown on the login page, but only while the public demo password is in use. */
export const demoPasswordHint = process.env.ADMIN_PASSWORD ? null : DEMO_PASSWORD;

const sign = (value: string) => createHmac("sha256", secret).update(value).digest("hex");

/** Hashing first makes both sides the same length, and the comparison takes constant time. */
const safeEqual = (a: string, b: string) => timingSafeEqual(Buffer.from(sign(a)), Buffer.from(sign(b)));

export const isCorrectPassword = (value: string) => safeEqual(value, password);

export function createSession(): string {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires)}`;
}

export function isValidSession(token: string | undefined): boolean {
  if (!token) return false;
  const [expires, signature = ""] = token.split(".");
  return safeEqual(signature, sign(expires)) && Number(expires) > Date.now();
}
