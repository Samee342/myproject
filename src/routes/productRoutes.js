import express from "express";
import productcontroller from "../controllers/productController.js";

const router = express.Router();
router.get("/", productcontroller.getproducts);

router.get("/:id", productcontroller.getproductsById);

router.post("/", productcontroller.postproducts);

router.put("/", productcontroller.updateproducts);

router.delete("/", productcontroller.deleteproducts);

export default router;
