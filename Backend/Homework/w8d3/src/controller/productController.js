import express from "express";
import Product from "../model/Product.js";
import QueryBuilder from "../utils/QueryBuilder.js";



async function getProducts(req, res) {
  try {
    const features = new QueryBuilder(Product.find(), req.query)
      .filter()
      .search()
      .sort()
      .limitFields()
      .paginate();
    const products = await features.execute();
    res.status(200).json({
      message: "Products retrieved successfully",
      page: features.page,
      limit: features.limit,
      results: products.length,
      status: "success",
      data: products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      message: "Product retrieved successfully",
      status: "success",
      data: product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


async function createProduct(req, res) {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({
      message: "Product created successfully",
      status: "success",
      data: product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}





export { getProducts, getProductById, createProduct };