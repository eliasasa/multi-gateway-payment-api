import { PaymentGateway } from "../gateways/payment-gateway.interface"
import { StripeGateway } from "../gateways/stripe.gateway"
import { PaypalGateway } from "../gateways/paypal.gateway"

export class PaymentGatewayFactory {

  static create(gateway: string): PaymentGateway {

    if (gateway === "stripe") {
      return new StripeGateway()
    }

    if (gateway === "paypal") {
      return new PaypalGateway()
    }

    throw new Error("Gateway not supported")

  }

}