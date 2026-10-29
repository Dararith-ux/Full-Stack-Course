import express from 'express';
import mongoose from 'mongoose';
import ProductModel from '../models/Product.js';
import ReviewModel from '../models/Review.js';
import CategoryModel from '../models/Category.js';
const productRouter = express.Router();

// CREATE - POST /api/products
productRouter.post('/', async (req, res) => {
    try {
        // The product request must include the category's MongoDB _id.
        if (!req.body.category) {
            return res.status(400).json({
                success: false,
                message: 'Category ID is required. Send it in the category field.'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.body.category)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID. Send the category MongoDB _id in the category field.'
            });
        }

        // FIX: `ref: 'Category'` in the Product schema does not verify that
        // the referenced category document exists, so check it before saving.
        const { category } = req.body;
        const existCategory = await CategoryModel.findById(category);
        if (!existCategory) {
            return res.status(404).json({
                success: false,
                message: 'Category not found',
                error: `No category with ID ${category} found`
            });
        }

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
        const query = {};

        // The README example uses a category slug/name; also accept a MongoDB ID.
        if (req.query.category) {
            const categoryValue = req.query.category.trim();
            if (mongoose.Types.ObjectId.isValid(categoryValue)) {
                query.category = categoryValue;
            } else {
                const escapedValue = categoryValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const category = await CategoryModel.findOne({
                    $or: [
                        { slug: new RegExp(`^${escapedValue}$`, 'i') },
                        { name: new RegExp(`^${escapedValue}$`, 'i') }
                    ]
                });

                // A valid but unknown category is an empty filtered result.
                if (!category) {
                    return res.status(200).json({ success: true, count: 0, data: [] });
                }
                query.category = category._id;
            }
        }

        if (req.query.inStock === 'true') query.stockQuantity = { $gt: 0 };
        if (req.query.inStock === 'false') query.stockQuantity = 0;
        if (req.query.status) query.status = req.query.status;

        const products = await ProductModel.find(query)
            .populate('category')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        return res.status(error.name === 'CastError' ? 400 : 500).json({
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



// post review for a product
productRouter.post('/:id/reviews', async (req, res) => {
    try {
        // The URL supplies a product ID, but that alone does not prove a
        // product with that ID exists. Verify it before creating the review.
        const reviewProduct = await ProductModel.findById(req.params.id);

        if (!reviewProduct) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`,
                data: []
            });
        }

        // Create review and assign product ID
        const review = new ReviewModel({
            ...req.body,
            product: req.params.id
        });

        await review.save();

        // Store review ID inside product
        reviewProduct.reviews.push(review._id);
        await reviewProduct.save();

        // Recalculate average rating
        await ReviewModel.calculateProductAverageRating(req.params.id);

        return res.status(201).json({
            success: true,
            message: 'Review created successfully',
            data: review
        });

    } catch (error) {
        return res.status(
            ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500
        ).json({
            success: false,
            message: 'Error creating review',
            error: error.message
        });
    }
});

// PUT /api/products/:id/reviews/:reviewId — edit a review belonging to a product
productRouter.put('/:id/reviews/:reviewId', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`
            });
        }

        // Match both IDs so a review cannot be edited through the wrong product URL.
        const review = await ReviewModel.findOne({
            _id: req.params.reviewId,
            product: product._id
        });
        if (!review) {
            return res.status(404).json({
                success: false,
                message: `No review with ID ${req.params.reviewId} found for this product`
            });
        }

        // Only allow review content fields to be edited; keep its product link and
        // system-managed fields (helpfulCount and verifiedPurchase) unchanged.
        const editableFields = ['customerName', 'customerEmail', 'rating', 'title', 'comment'];
        for (const field of editableFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                review[field] = req.body[field];
            }
        }

        await review.save();
        await ReviewModel.calculateProductAverageRating(product._id);

        return res.status(200).json({
            success: true,
            message: 'Review updated successfully',
            data: review
        });
    } catch (error) {
        return res.status(
            ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500
        ).json({
            success: false,
            message: 'Error updating review',
            error: error.message
        });
    }
});

// DELETE /api/products/:id/reviews/:reviewId — delete a review belonging to a product
productRouter.delete('/:id/reviews/:reviewId', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`
            });
        }

        const review = await ReviewModel.findOne({
            _id: req.params.reviewId,
            product: product._id
        });
        if (!review) {
            return res.status(404).json({
                success: false,
                message: `No review with ID ${req.params.reviewId} found for this product`
            });
        }

        await review.deleteOne();
        product.reviews.pull(review._id);
        await product.save();
        await ReviewModel.calculateProductAverageRating(product._id);

        return res.status(200).json({
            success: true,
            message: 'Review deleted successfully',
            data: { reviewId: review._id }
        });
    } catch (error) {
        return res.status(
            ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500
        ).json({
            success: false,
            message: 'Error deleting review',
            error: error.message
        });
    }
});

// get product reviews
productRouter.get('/:id/reviews', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: `No product with ID ${req.params.id} found`,
            });
        }

        const reviews = await ReviewModel.find({ product: product._id })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });

    } catch (error) {
        return res.status(error.name === 'CastError' ? 400 : 500).json({
            success: false,
            message: 'Error retrieving reviews',
            error: error.message
        });
    }
});



export default productRouter;
