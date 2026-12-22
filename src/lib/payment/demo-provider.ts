import { site } from "../../../site.config";
import { PaymentDeclinedError, type PaymentProvider } from "./types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const randomId = (prefix: string) => `${prefix}_demo${crypto.randomUUID().slice(0, 8)}`;

/** Pretends to be Razorpay. No network, no money. */
export function createDemoProvider({ shouldFail = false } = {}): PaymentProvider {
  return {
    async createOrder({ total }) {
      return { id: randomId("order"), amount: total * 100, currency: site.booking.currency };
    },
    async openCheckout(order) {
      await wait(900);
      if (shouldFail) throw new PaymentDeclinedError();
      return {
        razorpay_order_id: order.id,
        razorpay_payment_id: randomId("pay"),
        razorpay_signature: "demo",
      };
    },
    async verify() {
      return true;
    },
  };
}
