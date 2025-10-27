import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import session from "express-session";
import bcrypt from "bcryptjs";
import Ecommerce from "./models/ecommerce.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

// ✅ Express Session setup
app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // true only for HTTPS
  })
);

// ✅ MongoDB connect
mongoose
  .connect("mongodb://127.0.0.1:27017/ecommerceDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ User schema for login/register
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});
const User = mongoose.model("User", userSchema);

// ✅ JWT Secret
const JWT_SECRET = "jwtSecretKey123";

// 🔹 REGISTER route
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  const hash = await bcrypt.hash(password, 10);
  const newUser = new User({ username, password: hash });
  await newUser.save();
  res.json({ message: "Registration successful" });
});

// 🔹 LOGIN route
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

  // Create JWT
  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });

  // Save session
  req.session.user = user;
  res.json({ message: "Login successful", token });
});

// 🔹 Middleware: verify JWT
function verifyToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "Token missing" });

  jwt.verify(token.split(" ")[1], JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
}

// 🔹 Example Protected Route
app.get("/api/profile", verifyToken, (req, res) => {
  res.json({ message: "Welcome to your profile", userId: req.userId });
});

// ✅ E-commerce CRUD routes
app.get("/api/ecommerce", async (req, res) => {
  const items = await Ecommerce.find();
  res.json(items);
});

app.post("/api/ecommerce", verifyToken, async (req, res) => {
  const item = new Ecommerce(req.body);
  await item.save();
  res.json(item);
});

app.delete("/api/ecommerce/:id", verifyToken, async (req, res) => {
  await Ecommerce.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.put("/api/ecommerce/:id", verifyToken, async (req, res) => {
  const updated = await Ecommerce.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ✅ Logout route
app.get("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ message: "Logged out" }));
});

// ✅ Server Start
app.listen(5000, () => console.log("Server running on port 5000"));
