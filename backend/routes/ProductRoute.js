import express from "express";
import {
  getAllProducts,
  getProduct,
  updateProduct,
  createProduct,
  deleteProduct,
} from "../controller/ProductController.js";

const router = express.Router();

// 📦 Get all products
router.get("/", getAllProducts);
// 🔍 Get single product by ID
router.get("/:id", getProduct);
// ✏️ Update product by ID
router.put("/:id", updateProduct);
// ➕ Create a new product
router.post("/", createProduct);
// 🗑️ Delete product by ID
router.delete("/:id", deleteProduct);

export default router;
