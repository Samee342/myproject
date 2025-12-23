import express from "express";
import orderController from "../controllers/orderController.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ADMIN, MERCHANT } from "../constants/roles.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.get("/", auth, roleBasedAuth(ADMIN), orderController.getorder);

router.get(
  "/merchant",
  auth,
  roleBasedAuth(MERCHANT),
  orderController.getOrdersOfMerchant
);
router.get("/user", auth, orderController.getorderbyuser);

router.get("/:id", auth, orderController.getorderById);

router.put("/:id", auth, roleBasedAuth(ADMIN), orderController.updateorder);
//api/orders/id/payment
router.post("/:id/payment", auth, orderController.orderpayment);
router.put("/:id/payment/confirm", auth, orderController.confirmOrderPayment);

router.post("/", auth, orderController.createorder);
router.delete("/:id", auth, roleBasedAuth(ADMIN), orderController.deleteorder);

export default router;
