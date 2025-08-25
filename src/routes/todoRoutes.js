import express from "express";
import todoController from "../controllers/todoController.js";

const router = express.Router();

router.get("/", todoController.getuser);
router.post("/", todoController.postuser);
router.put("/", todoController.updateuser);

export default router;
