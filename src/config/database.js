import config from "./config.js";
import mongoose from "mongoose";

function connectDB() {
  mongoose
    .connect(config.mongodburl)
    .then(() => {
      console.log("database connected successfully");
    })
    .catch((error) => console.log(error));
}

export default connectDB;
