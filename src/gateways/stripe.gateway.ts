import axios from "axios"
import { PaymentGateway } from "./payment-gateway.interface"
import { PaymentInput, PaymentResult } from "../types/payment.types"
import { env } from "../config/env"

export class StripeGateway implements PaymentGateway {
  name = "gateway1"

  async processPayment(data: PaymentInput): Promise<PaymentResult> {

    try {

      // Login no gateway
      const loginResponse = await axios.post(`${env.gateway1.url}/login`, {
        email: env.gateway1.email,
        token: env.gateway1.token
      })

      const token = loginResponse.data.token

      // Criar transação
      const response = await axios.post(
        `${env.gateway1.url}/transactions`,
        {
          amount: data.amount,
          name: data.name,
          email: data.email,
          cardNumber: data.cardNumber,
          cvv: data.cvv
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return {
        id: response.data.id,
        amount: data.amount,
        currency: data.currency,
        status: "approved",
        gateway: "gateway1"
      }

    } catch (error) {

      throw new Error("Gateway 1 failed")

    }

  }

}