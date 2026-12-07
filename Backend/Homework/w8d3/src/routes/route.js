import { getReview, writeReview } from "../controller/reviewController.js";
import productRouter from "./productRoute.js";
import express from "express";

const router = express.Router();

router.use("/products", productRouter);
router.route("/reviews/:id").get(getReview).put(writeReview).delete(writeReview);

export default router;