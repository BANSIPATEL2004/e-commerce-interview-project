import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post("/productsave", async (req, res) => {
  const { name, price, description } = req.body;
  const product = await Product.create({ name, price, description });
  res.json(product);
});

export default router;
