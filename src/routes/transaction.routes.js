import express from "express";
import { validateToken } from "../middlewares/auth.middleware.js";
import { createTransaction, listTransactions } from "../controllers/transaction.controller.js";

const router = express.Router();
router.use(validateToken);

router.get("/", listTransactions);
router.post("/", createTransaction);

export default router;
