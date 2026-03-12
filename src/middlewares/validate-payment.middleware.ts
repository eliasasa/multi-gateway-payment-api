import { Request, Response, NextFunction } from "express"
import { paymentSchema } from "../validators/payment.validator"

export function validatePayment(req: Request, res: Response, next: NextFunction) {

  const result = paymentSchema.safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({
      error: "Invalid payment data",
      details: result.error.issues
    })
  }

  req.body = result.data

  next()
}