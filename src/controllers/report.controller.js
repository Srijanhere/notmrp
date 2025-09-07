import { Product } from "../models/product.model.js";
import { Transaction } from "../models/transaction.model.js";

//GET - /api/reports/inventory - for getting inventory
export const inventoryReport = async (req, res) => {
  try {
    const products = await Product.find({ businessId: req.user.businessId }).select("name stock price category");
    res.json(products);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//GET - /api/reports/transactions - for getting transactions
export const transactionsReport = async (req, res) => {
  try {
    const { from, to, type } = req.query;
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
