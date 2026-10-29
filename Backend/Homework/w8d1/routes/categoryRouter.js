import express from 'express';
import categoryModel from '../models/Category.js';

const categoryRouter = express.Router();

// POST /api/categories — create a category (README requirement)
categoryRouter.post('/', async (req, res) => {
    try {
        // TODO 1: Read the category fields from req.body.
        const category = new categoryModel(req.body);
        // Required by the README: name. Optional: description and icon/image URL.

        // TODO 2: Create a Category document using the request data.

        // TODO 3: Save the new category to MongoDB.
        await category.save()
        // TODO 4: Return HTTP 201 with a JSON response, for example:
        return res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: category
        })
        // Example shape:
        // { success: true, data: savedCategory }
    } catch (error) {
        // TODO 5: Handle validation/database errors and return an appropriate
        return res.status(400).json({
            success: false,
            message: 'Error creating category',
            error: error.message
        });
        // client error status with a JSON response containing the error message.
    }
});

// GET /api/categories — list categories (README requirement)
categoryRouter.get('/', async (req, res) => {
    try {
        // TODO 1: Fetch categories from MongoDB with Category.find(...).
        const categories = await categoryModel.find();
        // The README only requires listing categories; no filters are required.
        if (!categories || categories.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No categories found',
                data: []
            });
        }
        return res.status(200).json({
            success: true,
            message: 'Categories retrieved successfully',
            data: [...categories]
        });
        // Example shape:
        // { success: true, data: categories }
        // TODO 2: Return HTTP 200 with a JSON response containing the categories.
    } catch (error) {
        // TODO 3: Handle server/database errors and return an appropriate
        return res.status(500).json({
            success: false,
            message: 'Error retrieving categories',
            error: error.message
        });
        // server error status with a JSON response containing the error message.
    }
});


// PUT /api/categories/:id — update a category (README requirement)
categoryRouter.put('/:id', async (req, res) => {
    try {
        // TODO 1: Fetch categories from MongoDB with Category.find(...).
        const updateCategory = await categoryModel.findById(req.params.id);
        // The README only requires listing categories; no filters are required.
        if (!updateCategory) {
            return res.status(404).json({
                success: false,
                message: 'No categories found',
                data: []
            });
        }

        updateCategory.set(req.body);
        updateCategory.updatedAt = new Date();
        await updateCategory.save();

        return res.status(200).json({
            success: true,
            message: 'Categories retrieved successfully',
            data: updateCategory
        });
        // Example shape:
        // { success: true, data: categories }
        // TODO 2: Return HTTP 200 with a JSON response containing the categories.
    } catch (error) {
        // TODO 3: Handle server/database errors and return an appropriate
        return res.status(500).json({
            success: false,
            message: 'Error updating categories',
            error: error.message
        });
        // server error status with a JSON response containing the error message.
    }
});

// delete
categoryRouter.delete('/:id', async (req, res) => {
    try {
        const deleteCategory = await categoryModel.findByIdAndDelete(req.params.id);
        if (!deleteCategory) {
            return res.status(404).json({
                success: false,
                message: `No category with ID ${req.params.id} found`,
                data: []
            });
        }
        return res.status(200).json({
            success: true,
            message: `Category ${req.params.id} deleted successfully`,
            data: deleteCategory
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error deleting category',
            error: error.message
        });
    }
});

export default categoryRouter;
