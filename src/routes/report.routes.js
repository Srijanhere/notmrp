import express from "express";
import { validateToken } from "../middlewares/auth.middleware.js";
import { inventoryReport, transactionsReport } from "../controllers/report.controller.js";

const router = express.Router();
router.use(validateToken);

router.get("/inventory", inventoryReport);
router.get("/transactions", transactionsReport);

export default router;
