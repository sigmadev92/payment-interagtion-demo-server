import { Router } from "express";
import {
  checkout,
  paymentVerification,
} from "../controllers/payment.controller.js";

const router = Router();

router.post("/checkout", checkout);
router.post("/verification", paymentVerification);

export default router;
