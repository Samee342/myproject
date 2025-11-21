import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

router.post("/", userController.createuser);
router.get("/", userController.getuser);
router.get("/:id", userController.getuserById);
router.put("/:id", userController.updateuser);
router.delete("/:id", userController.deleteuser);

export default router;
