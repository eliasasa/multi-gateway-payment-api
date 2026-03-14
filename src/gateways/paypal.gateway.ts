import axios from "axios"
import { PaymentGateway } from "./payment-gateway.interface"
import { PaymentInput, PaymentResult } from "../types/payment.types"
import { env } from "../config/env"

export class PaypalGateway implements PaymentGateway {
  name = "gateway2"
  async processPayment(data: PaymentInput): Promise<PaymentResult> {

    try {

      const response = await axios.post(
        `${env.gateway2.url}/transacoes`,
        {
          valor: data.amount,
          nome: data.name,
          email: data.email,
          numeroCartao: data.cardNumber,
          cvv: data.cvv
        },
        {
          headers: {
            "Gateway-Auth-Token": env.gateway2.token,
            "Gateway-Auth-Secret": env.gateway2.secret
          }
        }
      )

      return {
        id: response.data.id,
        amount: data.amount,
        currency: data.currency,
        status: "approved",
        gateway: "gateway2"
      }

    } catch (error) {

      throw new Error("Gateway 2 failed")

    }

  }

}