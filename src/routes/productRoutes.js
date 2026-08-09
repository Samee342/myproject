import express from "express";
import productcontroller from "../controllers/productController.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { MERCHANT } from "../constants/roles.js";

const router = express.Router();

router.get("/", productcontroller.getproducts);
router.get("/count", productcontroller.getCount);

router.get("/:id", productcontroller.getproductsById);

router.post("/", auth, roleBasedAuth(MERCHANT), productcontroller.postproducts);

router.put(
  "/:id",
  auth,
  roleBasedAuth(MERCHANT),
  productcontroller.updateproducts,
);

router.delete("/:id", auth, productcontroller.deleteproducts);

export default router;
