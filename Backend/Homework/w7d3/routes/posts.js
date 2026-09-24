import express from "express";
import { posts as initialPosts, categories as initialCategories, authors as initialAuthor } from "../src/data.js";
let categories = [...initialCategories];
let authors = [...initialAuthor];
let posts = [...initialPosts];


const postRouter = express.Router();

postRouter.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Successfully get posts",
        data: posts
    });
});


postRouter.get("/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({
            success: false,
            message: "Post not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Successfully get post",
        data: post
    });
});

// {
//         id: 3,
//         title: "REST API Best Practices",
//         slug: "rest-api-best-practices",
//         content: "A well-designed REST API should be simple and consistent...",
//         authorId: 3,
//         categoryId: 4,
//         published: true,
//         createdAt: "2024-01-25T12:00:00Z",
//         updatedAt: "2024-01-25T12:00:00Z"
//     },

postRouter.post("/", (req, res) => {
    const {
        title,
        slug,
        content,
        authorId,
        categoryId,
        published
    } = req.body;


    if (!title || !content || !authorId || !categoryId) {
        return res.status(400).json({
            success: false,
            message: "Title, content, authorId, and categoryId are required."
        });
    }
    const authorExists = authors.some(a => a.id === authorId);
    if (!authorExists) {
        return res.status(400).json({
            success: false,
            message: "Author with the given authorId does not exist."
        });
    }

    const categoryExists = categories.some(c => c.id === categoryId);
    if (!categoryExists) {
        return res.status(400).json({
            success: false,
            message: "Category with the given categoryId does not exist."
        });
    }


    const newPost = {
        id: posts.length + 1,
        title: title,
        slug: slug ? slug.toLowerCase().replace(/\s+/g, "-") : title.toLowerCase().replace(/\s+/g, "-"),
        content: content,
        authorId: authorId,
        categoryId: categoryId,
        published: published ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    posts.push(newPost);

    return res.status(201).json({
        success: true,
        message: "Successfully created new post.",
        data: newPost
    });
});



postRouter.put("/:id", (req, res) => {

    const postId = Number(req.params.id);

    const {
        title,
        slug,
        content,
        authorId,
        categoryId,
        published
    } = req.body;

    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({
            success: false,
            message: "Post not found."
        });
    }

    if (title) {
        post.title = title;
    }

    if (slug) {
        post.slug = slug.toLowerCase().replace(/\s+/g, "-");
    }

    if (content) {
        post.content = content;
    }

    if (authorId) {
        const authorExists = authors.find(a => a.id === authorId);

        if (!authorExists) {
            return res.status(404).json({
                success: false,
                message: "Author with the given authorId does not exist."
            });
        }

        post.authorId = authorId;
    }

    if (categoryId) {
        const categoryExists = categories.find(c => c.id === categoryId);

        if (!categoryExists) {
            return res.status(404).json({
                success: false,
                message: "Category with the given categoryId does not exist."
            });
        }

        post.categoryId = categoryId;
    }

    if (published !== undefined) {
        post.published = published;
    }

    post.updatedAt = new Date().toISOString();

    return res.status(200).json({
        success: true,
        message: "Successfully updated post.",
        data: post
    });
});

postRouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const deletePost = posts.find((p) => p.id === id);

    if (!deletePost) {
        return res.status(404).json({
            success: false,
            message: "Post not found."
        });
    }

    posts = posts.filter((p) => p.id !== id);

    return res.status(200).json({
        success: true,
        message: `Deleted post ${id}, name: ${deletePost.title}`,
        data: deletePost
    });
});

export default postRouter;
