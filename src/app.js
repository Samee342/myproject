import express from "express";
import config from "./config/config.js";
import productRoutes from "./routes/productRoutes.js"; // ⚠️ match exact case

const app = express();
app.get("/", (req, res) => {
  res.status(201).json({
    name: "samee",
    age: 21,
  });
});
app.use("/", productRoutes);

app.listen(config.port, () => {
  console.log(`server running at port ${config.port}`);
});
