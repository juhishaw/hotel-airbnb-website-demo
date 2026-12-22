import { demoRepository } from "./demo-repository";
import type { BookingRepository } from "./types";

/** The app's one data source. Swap this line to connect a real backend. */
export const repository: BookingRepository = demoRepository;

export * from "./types";
