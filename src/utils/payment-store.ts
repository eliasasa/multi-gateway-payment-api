import { PaymentResult } from "../types/payment.types"

const payments: PaymentResult[] = []

export function savePayment(payment: PaymentResult) {
  payments.push(payment)
}

export function getPayments() {
  return payments
}

export function getPaymentById(id: string) {
  return payments.find(payment => payment.id === id)
}