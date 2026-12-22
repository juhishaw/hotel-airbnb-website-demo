import type { Guest } from "../data/types";

/** Same shape as a Razorpay order. `amount` is in paise. */
export type PaymentOrder = { id: string; amount: number; currency: string };

/** Same shape as Razorpay's checkout response. */
export type PaymentReceipt = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type PaymentRequest = {
  bookingId: string;
  /** Rupees */
  total: number;
  guest: Guest;
};

export class PaymentDeclinedError extends Error {
  constructor() {
    super("Payment declined");
    this.name = "PaymentDeclinedError";
  }
}

/** The three steps of a Razorpay payment. Steps 1 and 3 belong on your server. */
export interface PaymentProvider {
  /** 1. Create an order for the amount */
  createOrder(request: PaymentRequest): Promise<PaymentOrder>;
  /** 2. The guest pays. Throws PaymentDeclinedError if they can't or don't. */
  openCheckout(order: PaymentOrder, request: PaymentRequest): Promise<PaymentReceipt>;
  /** 3. Check the signature, to prove the payment is real */
  verify(receipt: PaymentReceipt): Promise<boolean>;
}
