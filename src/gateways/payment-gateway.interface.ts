import { PaymentInput, PaymentResult } from "../types/payment.types"

export interface PaymentGateway {
  processPayment(data: PaymentInput): Promise<PaymentResult>
}