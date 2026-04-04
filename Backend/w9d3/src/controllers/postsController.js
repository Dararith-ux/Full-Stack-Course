import Post from "../models/Posts.js";
import PostModel from "../models/Posts.js";
import asyncHandler from "express-async-handler";
//create

export const createPost = asyncHandler(async (req, res) => {
    const post = new PostModel(req.body);
    const createdPost = await post.save();
    if (createdPost) {
        res.status(201).json({
            success: true,
            data: createdPost,
        })
    } else {
        res.status(400).json({
            success: false,
            message: "Failed to create post"
        });
    }
})




// get all posts
export const getAllPosts = asyncHandler(async (req, res) => {
    const query = {};
    const sortBy = req.query.sort
        ? req.query.sort.split(' ').join(' ')
        : 'createdAt';

    const minAge = parseInt(req.query.minAge);
    const maxAge = parseInt(req.query.maxAge);

    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const skip = (page - 1) * limit;

    // Find posts and populate author with age filter
    let posts = await PostModel.find({})
        .populate({
            path: 'author',
            match: {
                ...(minAge && { age: { $gte: minAge } }),
                ...(maxAge && { age: { $lte: maxAge } })
            }
            // no 'select' → returns all author fields
        })
        .sort(sortBy)
        .limit(limit)
        .skip(skip);

    // Remove posts where author didn't match age filter
    posts = posts.filter(post => post.author !== null);

    const total = await PostModel.countDocuments(query)

    res.json({
        success: true,
        data: posts,
        meta: {
            currentPage: page,
            totalItems: total,
            totalPages: Math.ceil(total / limit),
            itemsPerPage: limit,
            hasNextPage: page < Math.ceil(total / limit),
            hasPrevPage: page > 1
        }
    });
});
// get a single post
export const getPostById = asyncHandler(async (req, res) => {
    const posts = await PostModel.findById(req.params.id)
    if (posts) {
        res.status(201).json({
            success: true,
            data: posts,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }
})

// update Post
export const updatePostById = asyncHandler(async (req, res) => {
    const posts = await PostModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidator: true }
    );
    if (posts) {
        res.status(201).json({
            success: true,
            data: posts,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }
}
)
// delete Post

export const deletePostById = asyncHandler(async (req, res) => {
    const posts = await PostModel.findByIdAndDelete(req.params.id);
    if (posts) {
        res.status(201).json({
            success: true,
            data: posts,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }
})
