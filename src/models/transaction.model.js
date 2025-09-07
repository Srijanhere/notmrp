import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  type:       { type: String, enum: ["sale", "purchase"], required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Contact" },
  vendorId:   { type: mongoose.Schema.Types.ObjectId, ref: "Contact" },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      quantity:  { type: Number, required: true, min: 1 },
      price:     { type: Number, required: true }
    }
  ],
  totalAmount:{ type: Number, required: true },
  date:       { type: Date, default: Date.now },
  businessId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Transaction= mongoose.model("Transaction", transactionSchema);
