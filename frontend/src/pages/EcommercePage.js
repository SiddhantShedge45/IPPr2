import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EcommercePage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "", image: "" });
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  // Fetch all products when component loads
  useEffect(() => {
    fetchProducts();
  }, []);

  // 🟢 Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/ecommerce");
      setProducts(res.data);
    } catch (error) {
      console.error("❌ Error fetching products:", error);
      alert("Failed to load products. Please check your backend connection.");
    }
  };

  // 🟢 Add new product
  const addProduct = async () => {
    if (!form.name || !form.price || !form.category)
      return alert("⚠️ Please fill all fields before adding a product!");

    try {
      await axios.post("http://localhost:5000/api/ecommerce", form);
      setForm({ name: "", price: "", category: "", image: "" });
      fetchProducts();
      alert("✅ Product added successfully!");
    } catch (error) {
      console.error("❌ Error adding product:", error);
      alert("Failed to add product.");
    }
  };

  // 🔴 Delete product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/ecommerce/${id}`);
      fetchProducts();
      alert("🗑️ Product deleted successfully!");
    } catch (error) {
      console.error("❌ Error deleting product:", error);
      alert("Failed to delete product.");
    }
  };

  // 🛒 Add product to cart
  const addToCart = (p) => {
    const existing = cart.find((c) => c._id === p._id);
    if (existing) {
      setCart(cart.map((c) => (c._id === p._id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };

  // ❌ Remove product from cart
  const removeFromCart = (id) => setCart(cart.filter((c) => c._id !== id));

  // ✅ Checkout popup only (no API)
  const checkout = () => {
    if (cart.length === 0) {
      alert("🛍️ Your cart is empty!");
      return;
    }
    alert("✅ Checkout Successful! Thank you for shopping with us.");
    setCart([]);
  };

  // 🔍 Search + Filter logic
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!filter || p.category === filter)
  );

  // ======================== JSX UI ========================
  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-3xl font-bold mb-4 text-center text-purple-700">
        🛒 E-Commerce Dashboard
      </h2>

      {/* 🔍 Search & Filter Section */}
      <div className="flex justify-center gap-4 mb-6">
        <input
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {[...new Set(products.map((p) => p.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* ➕ Add Product Section */}
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="border p-2 rounded"
        />
        <button
          onClick={addProduct}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Add Product
        </button>
      </div>

      {/* 🧾 Product Display Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredProducts.length === 0 ? (
          <p className="text-center col-span-3 text-gray-500">No products found</p>
        ) : (
          filteredProducts.map((p) => (
            <div
              key={p._id}
              className="border rounded-lg p-3 shadow bg-white hover:shadow-md transition"
            >
              {p.image && (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-40 w-full object-cover mb-2 rounded"
                />
              )}
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p>₹{p.price}</p>
              <p className="text-sm text-gray-600 mb-1">{p.category}</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => addToCart(p)}
                  className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => deleteProduct(p._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 🛍️ Cart Section */}
      <div className="mt-10 border-t pt-4 bg-white p-4 rounded shadow">
        <h2 className="text-2xl font-semibold mb-2 text-purple-700">🧺 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            {cart.map((c) => (
              <div
                key={c._id}
                className="flex justify-between mb-2 border-b pb-1 text-gray-800"
              >
                <span>
                  {c.name} x {c.qty}
                </span>
                <span>₹{c.price * c.qty}</span>
                <button
                  onClick={() => removeFromCart(c._id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
            <p className="font-bold mt-2">
              Total: ₹{cart.reduce((a, b) => a + b.price * b.qty, 0)}
            </p>
            <button
              onClick={checkout}
              className="bg-purple-600 text-white p-2 rounded mt-2 hover:bg-purple-700"
            >
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
