import { Router } from "express";
import { getProfile, loginAdmin, registerAdmin } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/me", authMiddleware, getProfile);

export default router;
