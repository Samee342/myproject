import express from "express";
import productcontroller from "../controllers/productController.js";

const router = express.Router();
router.get("/", productcontroller.getproducts);

router.get("/:id", productcontroller.getproductsById);

router.post("/", productcontroller.postproducts);

router.put("/:id", productcontroller.updateproducts);

router.delete("/:id", productcontroller.deleteproducts);

export default router;
