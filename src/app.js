import express from "express";
import bodyParser from "body-parser";

import config from "./config/config.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import todoRoute from "./routes/todoRoutes.js";
import connectDB from "./config/database.js";

const app = express();

connectDB();

app.use(bodyParser.json());
app.get("/", (req, res) => {
  res.status(201).json({
    name: "samee",
    age: 21,
  });
});
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.use("/todo", todoRoute);

app.listen(config.port, () => {
  console.log(`server running at port ${config.port}`);
});
