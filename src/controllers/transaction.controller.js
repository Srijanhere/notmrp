import { Product } from "../models/product.model.js";
import { Transaction } from "../models/transaction.model.js";

//GET - /api/transactions/ - for getting a transaction
export const listTransactions = async (req, res) => {
  try {
    const { type, from, to } = req.query;
    const filter = { businessId: req.user.businessId };
    if (type) filter.type = type;
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }
    const txns = await Transaction.find(filter).populate("customerId vendorId products.productId").sort({ date: -1 });
    res.json(txns);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//POST - /api/transactions/ - for creating a transaction
export const createTransaction = async (req, res) => {
  try {
    const { type, customerId, vendorId, products } = req.body;
    if (!type || !Array.isArray(products) || products.length === 0) return res.status(400).json({ error: "Invalid body" });

    // compute total
    let total = 0;
    for (const p of products) {
      if (!p.productId || !p.quantity || typeof p.price !== "number") {
        return res.status(400).json({ error: "Each product requires productId, quantity and price" });
      }
      total += p.quantity * p.price;
    }

    // stock updates
    for (const p of products) {
      const product = await Product.findOne({ _id: p.productId, businessId: req.user.businessId });
      if (!product) return res.status(404).json({ error: `Product ${p.productId} not found` });

      if (type === "sale") {
        if (product.stock < p.quantity) return res.status(400).json({ error: `Insufficient stock for ${product.name}` });
        product.stock -= p.quantity;
      } else if (type === "purchase") {
        product.stock += p.quantity;
      }
      await product.save();
    }

    const txn = await Transaction.create({
      type,
      customerId: type === "sale" ? customerId : undefined,
      vendorId:   type === "purchase" ? vendorId : undefined,
      products,
      totalAmount: total,
      businessId: req.user.businessId
    });
    res.status(201).json(txn);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};
