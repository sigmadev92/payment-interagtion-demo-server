import { config } from "dotenv";

config();

const PORT = process.env.PORT || 4444;
const RAZORPAY_API_KEY = process.env.RAZORPAY_API_KEY;
const RAZORPAY_API_SECRET = process.env.RAZORPAY_API_SECRET;
const MONGO_URI = process.env.MONGO_URI;
export { PORT, RAZORPAY_API_KEY, RAZORPAY_API_SECRET, MONGO_URI };
