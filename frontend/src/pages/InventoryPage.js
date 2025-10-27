import React, { useState } from "react";

function Ecommerce() {
  const [cart, setCart] = useState([]);
  const [product, setProduct] = useState("");

  const addToCart = () => {
    if (product) setCart([...cart, product]);
    setProduct("");
  };

  return (
    <div className="page">
      <h2>E-Commerce Module</h2>
      <input
        placeholder="Product name"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />
      <button onClick={addToCart}>Add to Cart</button>
      <h3>Cart Items</h3>
      <ul>{cart.map((c, i) => <li key={i}>{c}</li>)}</ul>
    </div>
  );
}

export default Ecommerce;
