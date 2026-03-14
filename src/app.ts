import express from "express";
import cors from "cors";
import helmet from "helmet";

import paymentRoutes from "./routes/payment.routes";
import { errorHandler } from "./middlewares/error-handler.middleware"

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use(express.json({ limit: "10kb" }))

app.use(errorHandler)

app.use("/payments", paymentRoutes);

export default app;