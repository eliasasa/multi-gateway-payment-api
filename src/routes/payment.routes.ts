import { Router } from "express"
import { PaymentController } from "../controllers/payment.controller"
import { validatePayment } from "../middlewares/validate-payment.middleware"

const router = Router()
const controller = new PaymentController()

router.post("/", validatePayment, controller.create)

router.get("/", controller.getAll)

router.get("/:id", controller.getById)

export default router