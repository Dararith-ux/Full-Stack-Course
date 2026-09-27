import express from "express";
import { posts as initialPosts, categories as initialCategories, authors as initialAuthor } from "../src/data.js";
let categories = [...initialCategories];
let authors = [...initialAuthor];
let posts = [...initialPosts];


const postRouter = express.Router();


postRouter.get("/", (req, res) => {

    const { category, authorId, sort, search } = req.query

    let filteredPosts = posts

    if (category) {
        const foundCategory = categories.find((c) => c.slug === category.toLowerCase().replace(/\s+/g, "-"))
        if (!foundCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            })
        }
        filteredPosts = posts.filter((p) => p.categoryId === foundCategory.id)
    }


    if (authorId) {
        const foundAuthor = authors.find((a) => a.id === parseInt(authorId))
        if (!foundAuthor) {
            return res.status(404).json({
                success: false,
                message: "Author not found",
            })
        }
        filteredPosts = filteredPosts.filter((p) => p.authorId === foundAuthor.id)
    }

    if (sort) {
        if (sort === "createdAt") {
            filteredPosts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        }
        if (sort === "-createdAt") {
            filteredPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        }
    }


    if (search) {
        filteredPosts = filteredPosts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
        if (filteredPosts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No posts found matching the search criteria",
            })
        }
    }


    // Pagination change: validate query params so page/limit cannot be 0, negative, or invalid text.
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
        return res.status(400).json({
            success: false,
            message: "Page and limit must be positive numbers"
        });
    }

    // Pagination change: save total before slicing so metadata shows all matching posts.
    const totalPosts = filteredPosts.length;
    const totalPages = Math.ceil(totalPosts / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    // Pagination change: only return the posts for the requested page.
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex)


    res.status(200).json({
        success: true,
        message: `Successfully get posts`,
        count: paginatedPosts.length,
        total: totalPosts,
        totalPages: totalPages,
        page: page,
        limit: limit,
        data: paginatedPosts.length > 0 ? paginatedPosts : "No posts found, out of index page or limit, please check your query params"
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
