import crypto from "crypto";
import { RAZORPAY_API_KEY, RAZORPAY_API_SECRET } from "../config/env.js";
import razorPayInstance from "../config/razorpay.config.js";
import { newPaymentRepo } from "../repositories/payment.repository.js";

export const checkout = async (req, res, next) => {
  const { amount } = req.body;
  var options = {
    amount: Number(amount) * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
    currency: "INR",
    //   receipt: "order_rcptid_11"
  };
  try {
    const order = await razorPayInstance.orders.create(options);
    console.log(order);
    res.status(201).send({
      success: true,
      message: "Payemnt received",
      order,
      key: RAZORPAY_API_KEY,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false, message: "Something went wrong" });
  }
};

export const paymentVerification = async (req, res, next) => {
  console.log(req.body);

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_API_SECRET)
    .update(body.toString())
    .digest("hex");

  console.log("signature Generated : " + expectedSignature);
  console.log("signature Received : " + razorpay_signature);

  if (expectedSignature === razorpay_signature) {
    //if the verication is successful, we will store the data in database
    const result = await newPaymentRepo({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });
    if (result.code != 201) {
      return res.status(result.code).json(result.response);
    }

    return res.redirect(
      `http://localhost:3000/payment/success?reference=${razorpay_payment_id}`
    );
  }
  return res.redirect(
    `http://localhost:3000/payment/failure?reference=${razorpay_payment_id}`
  );
};
