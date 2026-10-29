import express from 'express';
import ProductModel from '../models/Product.js';

const productRouter = express.Router();

// CREATE - POST /api/products
productRouter.post('/', async (req, res) => {
    try {
        const product = new ProductModel(req.body);
        // Create new product from request body
        await product.save()
        // Save to database
        return res.status(201).json({

            success: true,
            message: 'Product created successfully',
            data: product

        }
        )
        // Return 201 with data
    } catch (error) {
        // Return 400 with error message
        return res.status(400).json({
            success: false,
            message: 'Error creating product',
            error: error.message
        });
    }
});

// READ ALL - GET /api/products
productRouter.get('/', async (req, res) => {
    try {
        const products = await ProductModel.find();
        if (!products || products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No products found',
                data: []
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Products retrieved successfully',
            data: [...products] // Placeholder for actual product data
        });
        // Build query object from req.query
        // Find products matching query
        // Populate category reference
        // Return results
    } catch (error) {
        // Return 500 with error
        return res.status(500).json({
            success: false,
            message: 'Error retrieving products',
            error: error.message
        });
    }
});

// READ ONE - GET /api/products/:id
productRouter.get('/:id', async (req, res) => {
    try {
        const foundProduct = await ProductModel.findById(req.params.id);
        if (!foundProduct || foundProduct.length === 0) {
            return res.status(404).json({
                success: false,
                message: `No products with ${req.params.id} found`,
                data: []
            });
        }
        return res.status(200).json({
            success: true,
            message: `Get Product ${req.params.id} successfully`,
            data: foundProduct // Placeholder for actual product data
        });
        // Find by ID
        // Check if exists (return 404 if not)
        // Populate category
        // Return product
    } catch (error) {
        // Handle error
        return res.status(500).json({
            success: false,
            message: 'Error retrieving product',
            error: error.message
        });
    }
});

// UPDATE - PUT /api/products/:id
productRouter.put('/:id', async (req, res) => {
    try {
        const updatedProduct = await ProductModel.findById(
            req.params.id,
        )

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`,
                data: []
            });
        }

        updatedProduct.set(req.body);
        updatedProduct.updatedAt = new Date();
        await updatedProduct.save();

        return res.status(200).json({
            success: true,
            message: `Product ${req.params.id} updated successfully`,
            data: updatedProduct
        });
        // findByIdAndUpdate with options
        // Check if exists
        // Return updated product
    } catch (error) {
        // Handle error
        return res.status(
            error.name === 'CastError' || error.name === 'ValidationError'
                ? 400
                : 500
        ).json({
            success: false,
            message: 'Error updating product',
            error: error.message
        });
    }
});

// DELETE - DELETE /api/products/:id  
productRouter.delete('/:id', async (req, res) => {
    try {
        const deleteProduct = await ProductModel.findByIdAndDelete(req.params.id);
        if (!deleteProduct) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`,
                data: []
            });
        }
        return res.status(200).json({
            success: true,
            message: `Product ${req.params.id} deleted successfully`,
            data: deleteProduct
        });
        // Find and delete
        // Check if exists
        // Return success message
    } catch (error) {
        // Handle error
        return res.status(500).json({
            success: false,
            message: 'Error deleting product',
            error: error.message
        });
    }
});

export default productRouter;