// backend/models/Ecommerce.js
import mongoose from "mongoose";

const ecommerceSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  stock: Number,
  image: String,
});

const Ecommerce = mongoose.model("ecommerce", ecommerceSchema);
export default Ecommerce;
