import Payments from "../models/payment.model.js";
const newPaymentRepo = async (newPaymentData) => {
  try {
    const newPayment = await Payments(newPaymentData);
    await newPayment.save();
    return {
      code: 201,
      response: {
        success: true,
        message: "Payment verified successfully",
        newPayment,
      },
    };
  } catch (error) {
    console.log(error);
    return {
      code: 500,
      response: {
        success: false,
        message: "Payment is verified but something malfunctioned at our end.",
      },
    };
  }
};

export { newPaymentRepo };
