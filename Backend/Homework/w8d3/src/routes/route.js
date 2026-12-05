import productRouter from "./productRoute.js";
import express from "express";

const router = express.Router();

router.use("/products", productRouter);

export default router;