import express from "express";
import cors from "cors";
import paymentRouter from "./src/routes/payment.routes.js";
import { RAZORPAY_API_KEY } from "./src/config/env.js";
const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_, res) => {
  res.status(200).send("Backend");
});
app.get("/api/secrets/key", (req, res) =>
  res.status(200).send({ key: RAZORPAY_API_KEY })
);
app.use("/api/payment", paymentRouter);

export default app;
