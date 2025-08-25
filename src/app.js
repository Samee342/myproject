import express from "express";
import bodyParser from "body-parser";

import config from "./config/config.js";
import productRoutes from "./routes/productRoutes.js";
import todoRoute from "./routes/todoRoutes.js";

const app = express();

app.use(bodyParser.json());
app.get("/", (req, res) => {
  res.status(201).json({
    name: "samee",
    age: 21,
  });
});
app.use("/products", productRoutes);
app.use("/todo", todoRoute);

app.listen(config.port, () => {
  console.log(`server running at port ${config.port}`);
});
