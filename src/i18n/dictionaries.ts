import "server-only";
import { notFound } from "next/navigation";
import type en from "../../messages/en.json";
import { isLocale, type Locale } from "./config";

/** English defines the shape. A language with a missing key fails type checking. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("../../messages/en.json").then((module) => module.default),
  hi: () => import("../../messages/hi.json").then((module) => module.default),
};

/** Reads the `[locale]` route param and loads its dictionary. */
export async function getPageI18n(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: await dictionaries[locale]() };
}
