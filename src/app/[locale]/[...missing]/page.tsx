import { notFound } from "next/navigation";

/** Sends unknown addresses to not-found.tsx, inside the site layout. */
export default function MissingPage() {
  notFound();
}
