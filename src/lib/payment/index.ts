import { repository, type Booking, type BookingRequest } from "../data";
import { PaymentDeclinedError, type PaymentProvider } from "./types";

export { createDemoProvider } from "./demo-provider";
export * from "./types";

/**
 * Hold the nights, take the payment, then confirm. If anything fails, the nights are released,
 * so no guest pays for dates they can't have and no failed payment blocks the calendar.
 */
export async function bookAndPay(request: BookingRequest, provider: PaymentProvider): Promise<Booking> {
  const booking = await repository.holdBooking(request);
  try {
    const payment = { bookingId: booking.id, total: request.total, guest: request.guest };
    const order = await provider.createOrder(payment);
    const receipt = await provider.openCheckout(order, payment);
    if (!(await provider.verify(receipt))) throw new PaymentDeclinedError();
    return await repository.confirmBooking(booking.id, receipt.razorpay_payment_id);
  } catch (error) {
    await repository.releaseBooking(booking.id);
    throw error;
  }
}
