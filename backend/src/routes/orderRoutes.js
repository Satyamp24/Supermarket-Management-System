import { Router } from "express";
import { createBill, getOrders } from "../controllers/orderController.js";

const router = Router();

router.post("/bill", createBill);
router.get("/orders", getOrders);

export default router;
