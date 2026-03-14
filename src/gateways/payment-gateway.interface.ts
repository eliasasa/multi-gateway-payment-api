import { PaymentInput, PaymentResult } from "../types/payment.types"

export interface PaymentGateway {
  name: string
  processPayment(data: PaymentInput): Promise<PaymentResult>
}