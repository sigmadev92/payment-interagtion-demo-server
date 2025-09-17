import mongoose from "mongoose";
import { MONGO_URI } from "./env.js";

async function connectToDBUSingMongoose() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to Mongoose Successfully");
  } catch (error) {
    console.log(error);
  }
}

export default connectToDBUSingMongoose;
