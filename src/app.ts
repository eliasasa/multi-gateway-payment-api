import express from "express";
import cors from "cors";
import helmet from "helmet";

import paymentRoutes from "./routes/payment.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/payments", paymentRoutes);

export default app;