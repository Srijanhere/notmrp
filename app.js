import express from "express";
import dotenv from "dotenv";
import { connectToDB } from "./src/db/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import contactRoutes from "./src/routes/contact.routes.js";
import transactionRoutes from "./src/routes/transaction.routes.js";
import reportRoutes from "./src/routes/report.routes.js";

//config
dotenv.config();

const app=express();
connectToDB();

const PORT=process.env.PORT;

//middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/reports", reportRoutes);

//entry point
app.listen(PORT,console.log(`server running on ${PORT}`));