import express from "express";
import { validateToken } from "../middlewares/auth.middleware.js";
import { adjustStock, createProduct, deleteProduct, listProducts, updateProduct } from "../controllers/product.controller.js";

const router = express.Router();

router.use(validateToken);

router.get("/", listProducts);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.post("/:id/stock", adjustStock);

export default router;
