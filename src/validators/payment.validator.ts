import { z } from "zod"

export const paymentSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().length(3),

  name: z.string().min(2),
  email: z.string().email(),

  cardNumber: z.string().length(16),
  cvv: z.string().length(3)
})