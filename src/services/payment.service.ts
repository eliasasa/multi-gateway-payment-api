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
      try {
        console.log(`Trying gateway: ${gateway.name}`)

        const result = await gateway.processPayment(data)

        console.log(`Payment approved by ${gateway.name}`)

        savePayment(result)

        return result
      } catch (error) {
        console.log(`Gateway ${gateway.name} failed`)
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
