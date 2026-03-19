import Post from "../models/Posts.js";
import asyncHandler from "express-async-handler";
//create

export const createPost = asyncHandler(async (req, res) => {
    const post = new Post(req.body);
    const createdPost = await post.save();
    if(createdPost){
        res.status(201).json({
            success: true,
            data: createdPost,
        })
    }else{
        res.status(400).json({
            success: false,
            message: "Failed to create post"
        });
    }
})

// get all posts
export const getAllPosts = asyncHandler(async (req, res) => {
    const posts = await Post.find().populate("author");;
    if(posts){
        res.status(200).json({
            success: true,
            data: posts,
        });
    }else{
        res.status(404).json({
            success: false,
            message: "Posts not found"
        });
    }
})

// get a single post
export const getPostById = asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id)
    if (post) {
        res.status(201).json({
            success: true,
            data: post,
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
    const post = await Post.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidator: true }
    );
    if (post) {
        res.status(201).json({
            success: true,
            data: post,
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
    const post = await Post.findByIdAndDelete(req.params.id);
    if (post) {
        res.status(201).json({
            success: true,
            data: post,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Post not found",
        });
    }
})
