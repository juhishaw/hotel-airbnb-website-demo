import { site, stays, type StayId } from "../../../site.config";
import { nightsBetween } from "../dates";
import { bookedNights, createDemoData, type DemoData } from "./demo-data";
import { DatesTakenError, type Availability, type Booking, type BookingRepository } from "./types";

const STORAGE_KEY = "demo-bookings-v1";
// No 0/O or 1/I/L: guests read these IDs out over the phone.
const ID_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function createBookingId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `${site.booking.idPrefix}-${Array.from(bytes, (b) => ID_ALPHABET[b % ID_ALPHABET.length]).join("")}`;
}

const isActive = (booking: Booking) => booking.status === "confirmed" || (booking.heldUntil ?? 0) > Date.now();

/**
 * Keeps bookings in the visitor's own browser. Each prospect gets a private sandbox: they can book
 * a stay, then find it in the admin, without a server and without affecting anyone else's demo.
 */
class DemoRepository implements BookingRepository {
  private listeners = new Set<() => void>();
  private memory: DemoData | null = null;

  private read(): DemoData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored) as DemoData;
    } catch {
      // Storage blocked or damaged: carry on with data held in memory.
    }
    this.memory ??= createDemoData();
    return this.memory;
  }

  private write(data: DemoData) {
    this.memory = data;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // See read().
    }
    this.listeners.forEach((listener) => listener());
  }

  async getRates() {
    return this.read().rates;
  }

  async setRate(stayId: StayId, nightlyRate: number) {
    const data = this.read();
    this.write({ ...data, rates: { ...data.rates, [stayId]: nightlyRate } });
  }

  async getAvailability(stayId: StayId) {
    const { blocked, bookings } = this.read();
    const availability: Availability = {};
    for (const night of blocked[stayId]) availability[night] = "blocked";
    for (const booking of bookings) {
      if (booking.stayId !== stayId || !isActive(booking)) continue;
      for (const night of bookedNights(booking)) availability[night] = "booked";
    }
    return availability;
  }

  async setBlocked(stayId: StayId, night: string, blocked: boolean) {
    const data = this.read();
    const others = data.blocked[stayId].filter((date) => date !== night);
    this.write({ ...data, blocked: { ...data.blocked, [stayId]: blocked ? [...others, night] : others } });
  }

  async holdBooking(request: Parameters<BookingRepository["holdBooking"]>[0]) {
    const taken = await this.getAvailability(request.stayId);
    if (nightsBetween(request.checkIn, request.checkOut).some((night) => taken[night])) {
      throw new DatesTakenError();
    }
    const booking: Booking = {
      ...request,
      id: createBookingId(),
      status: "pending",
      heldUntil: Date.now() + site.booking.holdMinutes * 60_000,
      createdAt: Date.now(),
    };
    const data = this.read();
    this.write({ ...data, bookings: [...data.bookings, booking] });
    return booking;
  }

  async confirmBooking(bookingId: string, paymentId: string) {
    const booking = await this.getBooking(bookingId);
    if (!booking) throw new Error(`Booking ${bookingId} not found`);
    const confirmed: Booking = { ...booking, status: "confirmed", paymentId, heldUntil: undefined };
    const data = this.read();
    this.write({ ...data, bookings: data.bookings.map((b) => (b.id === bookingId ? confirmed : b)) });
    return confirmed;
  }

  async releaseBooking(bookingId: string) {
    const data = this.read();
    this.write({ ...data, bookings: data.bookings.filter((b) => b.id !== bookingId) });
  }

  async getBooking(bookingId: string) {
    return this.read().bookings.find((booking) => booking.id === bookingId) ?? null;
  }

  async listBookings() {
    return this.read()
      .bookings.filter(isActive)
      .sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  }

  subscribe(onChange: () => void) {
    // The storage event reports changes made in other tabs, e.g. the admin open beside the site.
    const onStorage = (event: StorageEvent) => event.key === STORAGE_KEY && onChange();
    this.listeners.add(onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      this.listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  }

  async reset() {
    this.write(createDemoData());
  }
}

export const demoRepository: BookingRepository = new DemoRepository();

/** Prices before any admin change; used for the first render. */
export const startingRates = Object.fromEntries(stays.map((s) => [s.id, s.nightlyRate])) as DemoData["rates"];
