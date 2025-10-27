// backend/routes/ecommerce.js
import express from "express";
import Ecommerce from "../models/ecommerce.js";
 // ✅ Correct import path

const router = express.Router();

// ✅ Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Ecommerce.find();
    res.json(products);
  } catch (error) {
    console.error("❌ Error in GET /api/ecommerce:", error);
    res.status(500).json({ message: error.message });
  }
});

// ✅ Add a new product
router.post("/", async (req, res) => {
  try {
    const { name, price, category, stock, image } = req.body;
    const newProduct = new Ecommerce({ name, price, category, stock, image });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("❌ Error in POST /api/ecommerce:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
