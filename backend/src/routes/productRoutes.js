import { Router } from "express";
import { createProduct, deleteProduct, getInventory, getProducts } from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);
router.get("/inventory/all", getInventory);

export default router;
