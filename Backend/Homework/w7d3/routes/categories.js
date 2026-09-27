import express from "express";
import { categories as initialCategories, posts as initialPosts } from "../src/data.js";
let categories = [...initialCategories];
let posts = [...initialPosts]

const categoryRouter = express.Router();

categoryRouter.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Successfully get categories",
        data: categories
    });
});


categoryRouter.get("/:id", (req, res) => {
    const categoryId = parseInt(req.params.id);
    const category = categories.find(c => c.id === categoryId);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Successfully get category",
        data: category
    });
});


//post by category
categoryRouter.get("/:id/posts", (req, res) => {
    const categoryId = parseInt(req.params.id);
    const category = categories.find(c => c.id === categoryId);

    if (!category) {
        return res.status(404).json({
            success: false,
            message: "Category not found"
        });
    }

    const result = posts.filter((p)=> p.categoryId === categoryId)

    res.status(200).json({
        success: true,
        message: `Successfully get posts of category ${category.name} id: ${category.id}`,
        data: result
    });
});


categoryRouter.post("/", (req, res) => {
    const { name, slug, description } = req.body;

    if (!name) {
        return res.status(400).json({
            success: false,
            message: "Name is required."
        });
    }

    const newCategory = {
        id: categories.length + 1,
        name: name,
        slug: slug || name.toLowerCase().replace(/\s+/g, "-"),
        description: description || "Lorem ipsum....",
        createdAt: new Date().toISOString()
    };

    categories.push(newCategory);

    return res.status(201).json({
        success: true,
        message: "Successfully created new category.",
        data: newCategory
    });
});

export default categoryRouter;
