import express from "express";
import bodyParser from "body-parser";

import config from "./config/config.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import multer from "multer";
import connectcloudinary from "./config/cloudinary.js";

import userRoutes from "./routes/userRoutes.js";
import todoRoute from "./routes/todoRoutes.js";
import connectDB from "./config/database.js";
import logger from "./middlewares/logger.js";
import auth from "./middlewares/auth.js";
import roleBasedAuth from "./middlewares/roleBasedAuth.js";
import { ADMIN } from "./constants/roles.js";
import cors from "cors";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

connectDB();
connectcloudinary();

app.use(cors());

app.use(bodyParser.json());
app.use(logger);
app.get("/", (req, res) => {
  res.status(201).json({
    name: "samee",
    age: 21,
  });
});
app.use("/api/products", upload.array("images", 5), productRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api/users", auth, roleBasedAuth(ADMIN), userRoutes);
app.use("/api/auth", authRoutes);

app.use("/todo", todoRoute);

app.listen(config.port, () => {
  console.log(`server running at port ${config.port}`);
});
