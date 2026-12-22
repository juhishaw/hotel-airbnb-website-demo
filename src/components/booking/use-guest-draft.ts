"use client";

import { useState } from "react";
import type { Guest } from "@/lib/data";

const STORAGE_KEY = "guest-draft";
const emptyGuest: Guest = { name: "", email: "", phone: "", requests: "" };

function load(): Guest {
  try {
    return { ...emptyGuest, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return emptyGuest;
  }
}

/**
 * Keeps typed details through a refresh or language switch. Session storage, not the URL or
 * local storage: personal details should disappear when the tab closes.
 */
export function useGuestDraft() {
  const [guest, setGuest] = useState(load);

  function save(next: Guest) {
    setGuest(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The form still works without saving.
    }
  }

  function clear() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing was saved.
    }
  }

  return [guest, save, clear] as const;
}
