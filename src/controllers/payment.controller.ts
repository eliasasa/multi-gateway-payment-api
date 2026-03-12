import { Request, Response } from "express"
import { PaymentService } from "../services/payment.service"

const paymentService = new PaymentService()

export class PaymentController {

  async create(req: Request, res: Response) {
    try {

      const payment = await paymentService.createPayment(req.body)

      return res.status(201).json(payment)

    } catch (error) {

      return res.status(400).json({
        error: "Payment could not be processed"
      })

    }
  }

  getAll(req: Request, res: Response) {
    const payments = paymentService.getAllPayments()

    return res.json(payments)

  }

  getById(req: Request<{ id: string }>, res: Response) {
    const { id } = req.params

    const payment = paymentService.getPaymentById(id)

    if (!payment) {
      return res.status(404).json({
        error: "Payment not found"
      })
    }

    return res.json(payment)
  }

}