export type PaymentInput = {
  amount: number
  currency: string
  name: string
  email: string
  cardNumber: string
  cvv: string
}

export type PaymentResult = {
  id: string
  amount: number
  currency: string
  status: "approved" | "failed"
  gateway: string
}