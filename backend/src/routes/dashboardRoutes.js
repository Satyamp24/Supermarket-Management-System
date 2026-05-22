import { Router } from "express";
import { getDashboard, getDashboardSales } from "../controllers/dashboardController.js";

const router = Router();

router.get("/sales", getDashboardSales);
router.get("/", getDashboard);

export default router;
