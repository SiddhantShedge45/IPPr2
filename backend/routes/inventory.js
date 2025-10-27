import express from "express";
const router = express.Router();

// Temporary in-memory stock store (can be replaced later with MongoDB)
let stock = [
  { id: "s1", name: "Laptop", qty: 10, price: 50000 },
  { id: "s2", name: "Mouse", qty: 50, price: 300 },
];

// ✅ GET all items
router.get("/items", (req, res) => {
  res.json(stock);
});

// ✅ POST - Add new item
router.post("/items", (req, res) => {
  const { name, qty = 0, price = 0 } = req.body;
  const id = "s" + Date.now();
  const item = { id, name, qty: Number(qty), price: Number(price) };
  stock.push(item);
  res.json(item);
});

// ✅ POST - Adjust quantity (increase/decrease)
router.post("/items/:id/adjust", (req, res) => {
  const { id } = req.params;
  const { delta } = req.body; // integer
  const it = stock.find((x) => x.id === id);
  if (!it) return res.status(404).json({ error: "Item not found" });
  it.qty = Math.max(0, it.qty + Number(delta));
  res.json(it);
});

// ✅ DELETE - Remove item
router.delete("/items/:id", (req, res) => {
  stock = stock.filter((x) => x.id !== req.params.id);
  res.json({ ok: true });
});

export default router;
