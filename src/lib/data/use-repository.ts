"use client";

import { useEffect, useState } from "react";
import { repository, type BookingRepository, type Rates } from ".";
import { startingRates } from "./demo-repository";

/**
 * Loads data and keeps it current. Returns undefined until the first load.
 * Define `query` outside the component, or wrap it in useCallback.
 */
export function useRepository<T>(query: (repository: BookingRepository) => Promise<T>): T | undefined {
  const [data, setData] = useState<T>();

  useEffect(() => {
    let active = true;
    const load = () =>
      query(repository).then((result) => {
        if (active) setData(result);
      });
    load();
    const unsubscribe = repository.subscribe(load);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [query]);

  return data;
}

const ratesQuery = (repo: BookingRepository) => repo.getRates();

/** Current nightly rates. Starts from site.config.ts, so prices are in the initial HTML. */
export function useRates(): Rates {
  return useRepository(ratesQuery) ?? startingRates;
}
