import express from "express";
import userController from "../controllers/userController.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ADMIN } from "../constants/roles.js";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.post("/", roleBasedAuth(ADMIN), userController.createuser);
router.post("/merchant", roleBasedAuth(ADMIN), userController.createMerchant);
router.get("/", userController.getuser);
router.get("/:id", userController.getuserById);
router.put("/:id", upload.single("Image"), userController.updateuser);
router.put("/:id/roles", userController.updateuserRoles);
router.delete("/:id", userController.deleteuser);

export default router;
