import dotenv from "dotenv";
dotenv.config();

const config = {
  appUrl: process.env.APP_URL || "",
  port: process.env.PORT || 5000,
  mongodburl: process.env.MONGODB_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  cloudinary: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
    api_key: process.env.CLOUDINARY_API_KEY || "",
    api_secret: process.env.CLOUDINARY_API_SECRET || "",
  },
  khalti: {
    api_key: process.env.KHALTI_API_KEY || "",
    api_url: process.env.KHALTI_API_URL || "",
    return_url: process.env.KHALTI_RETURN_URL || "",
  },

  resendApiKey: process.env.RESEND_API_KEY || "",

  gemini: {
    apiKey: process.env.GEMINI_API_KEY || "",
    apiUrl: process.env.GEMINI_API_URL || "",
  },
};

export default config;
