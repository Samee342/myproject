import dotenv from "dotenv";
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongodburl: process.env.MONGODB_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || {},
};
export default config;
