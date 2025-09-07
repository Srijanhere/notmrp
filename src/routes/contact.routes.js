import express from "express";
import { validateToken } from "../middlewares/auth.middleware.js";
import { createContact, deleteContact, listContacts, updateContact } from "../controllers/contact.controller.js";

const router = express.Router();
router.use(validateToken);

router.get("/", listContacts);
router.post("/", createContact);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;
