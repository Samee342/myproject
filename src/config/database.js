import config from "./config.js";
import mongoose from "mongoose";

async function connectDB() {
  try {
    console.log("MongoDB URL exists:", !!config.mongodburl);

    await mongoose.connect(config.mongodburl);

    console.log("Database connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

export default connectDB;
