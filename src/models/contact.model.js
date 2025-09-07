import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  phone:      { type: String },
  email:      { type: String },
  address:    { type: String },
  type:       { type: String, enum: ["customer", "vendor"], required: true },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Contact=mongoose.model("Contact", contactSchema);
