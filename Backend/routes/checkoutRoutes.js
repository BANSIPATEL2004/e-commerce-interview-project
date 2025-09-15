import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) return res.status(404).json({ error: "Cart is empty" });

  let subtotal = 0;
  for (let i of cart.items) {
    const product = await Product.findById(i.productId);
    subtotal += product.price * i.quantity;
  }
  const tax = subtotal * 0.1;
  const discount = subtotal > 100 ? 20 : 0;
  const total = subtotal + tax - discount;

  res.json({ subtotal, tax, discount, total });
});

export default router;
