import express from "express"
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../controllers/product.controller.js"

const router = express.Router()

router.get("/", getProducts)

router.get("/:id", getProduct)

router.post("/", createProduct)

// update the product

router.put("/:id", updateProduct)

// delete the product

router.delete("/:id", deleteProduct)

export default router;