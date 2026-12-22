import type { StayId } from "../../../site.config";
import type { IsoDate } from "../dates";

export type Guest = { name: string; email: string; phone: string; requests?: string };

export type BookingRequest = {
  stayId: StayId;
  checkIn: IsoDate;
  checkOut: IsoDate;
  guests: number;
  guest: Guest;
  /** Total in rupees, including tax */
  total: number;
};

export type Booking = BookingRequest & {
  id: string;
  /** "pending" holds the nights while the guest pays, until `heldUntil` */
  status: "pending" | "confirmed";
  heldUntil?: number;
  paymentId?: string;
  createdAt: number;
};

export type NightStatus = "booked" | "blocked";
/** Nights that can't be booked. Any date not listed is open. */
export type Availability = Record<IsoDate, NightStatus>;
export type Rates = Record<StayId, number>;

export class DatesTakenError extends Error {
  constructor() {
    super("These dates are no longer available");
    this.name = "DatesTakenError";
  }
}

/**
 * Everything the site needs from a backend. The UI only knows this interface, so moving from
 * demo data to a real API means writing one new implementation (see docs/GOING-LIVE.md).
 */
export interface BookingRepository {
  getRates(): Promise<Rates>;
  setRate(stayId: StayId, nightlyRate: number): Promise<void>;

  getAvailability(stayId: StayId): Promise<Availability>;
  setBlocked(stayId: StayId, night: IsoDate, blocked: boolean): Promise<void>;

  /** Holds the nights while the guest pays. Throws DatesTakenError if any night is gone. */
  holdBooking(request: BookingRequest): Promise<Booking>;
  confirmBooking(bookingId: string, paymentId: string): Promise<Booking>;
  /** Gives the nights back after a failed payment. */
  releaseBooking(bookingId: string): Promise<void>;

  getBooking(bookingId: string): Promise<Booking | null>;
  listBookings(): Promise<Booking[]>;

  /** Calls back whenever data changes. Returns a function that stops listening. */
  subscribe(onChange: () => void): () => void;
  /** Demo only: puts the sample data back. */
  reset(): Promise<void>;
}
