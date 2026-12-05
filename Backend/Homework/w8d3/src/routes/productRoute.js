import express from "express";
import { getProducts, getProductById, createProduct } from "../controller/productController.js";

const productRouter = express.Router();

productRouter.get("/", getProducts);
productRouter.get("/:id", getProductById);
productRouter.post("/", createProduct);

export default productRouter;