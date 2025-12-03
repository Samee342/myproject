import express from "express";
import orderController from "../controllers/orderController.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ADMIN } from "../constants/roles.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.get("/", orderController.getorder);
router.post("/", auth, orderController.createorder);
router.delete("/:id", auth, roleBasedAuth(ADMIN), orderController.deleteorder);

export default router;
