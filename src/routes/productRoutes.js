import express from "express";
const router = express.Router();
router.get("/products", (req, res) => {
  res.send("ALL PRODUCTS");
});

export default router;
