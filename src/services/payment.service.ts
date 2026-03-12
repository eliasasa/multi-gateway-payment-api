import { PaymentInput, PaymentResult } from "../types/payment.types"
import { StripeGateway } from "../gateways/stripe.gateway"
import { PaypalGateway } from "../gateways/paypal.gateway"
import { savePayment, getPayments, getPaymentById } from "../utils/payment-store"

export class PaymentService {

  async createPayment(data: PaymentInput): Promise<PaymentResult> {

    const gateways = [
      new StripeGateway(),
      new PaypalGateway()
    ]

    for (const gateway of gateways) {
      console.log("Trying Stripe gateway...")

      try {

        const result = await gateway.processPayment(data)

        savePayment(result)
        console.log("Stripe payment success")

        return result

      } catch (error) {

        console.log("Gateway failed, trying next...")

      }

    }

    throw new Error("All gateways failed")
  }

  getAllPayments() {
    return getPayments()
  }

  getPaymentById(id: string) {
    return getPaymentById(id)
  }

}
