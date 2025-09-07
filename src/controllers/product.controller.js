import { Product } from "../models/product.model.js";

//GET - /api/products/ - for getting products
export const listProducts = async (req, res) => {
  try {
    const { name, category } = req.query;
    const filter = { businessId: req.user.businessId };
    if (name) filter.name = { $regex: name, $options: "i" };
    if (category) filter.category = category;
    const products = await Product.find(filter).sort({ name: 1 });
    res.json(products);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//POST - /api/products/ - for creating a product
export const createProduct = async (req, res) => {
  try {
    const { name, description, price,stock , category } = req.body;
    const product = await Product.create({
      name, description, price, stock, category, businessId: req.user.businessId
    });
    res.status(201).json(product);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//PUT - /api/products/:id - for updating a product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOneAndUpdate(
      { _id: id, businessId: req.user.businessId },
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//DELETE - /api/products/:id - for deleting a product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOneAndDelete({ _id: id, businessId: req.user.businessId });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json({  message: "Product Deleted Successfully" });
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//POST - /api/products/:id/stock - for updating stock value
export const adjustStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { delta } = req.body;
    if (typeof delta !== "number") return res.status(400).json({ error: "delta number required" });

    const product = await Product.findOne({ _id: id, businessId: req.user.businessId });
    if (!product) return res.status(404).json({ error: "Product not found" });

    product.stock = Math.max(0, product.stock + delta);
    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};
