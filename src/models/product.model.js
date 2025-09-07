import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String },
  price:       { type: Number, required: true, default: 0 },
  stock:       { type: Number, required: true, default: 0 },
  category:    { type: String },
  businessId:  { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Product= mongoose.model("Product", productSchema);
