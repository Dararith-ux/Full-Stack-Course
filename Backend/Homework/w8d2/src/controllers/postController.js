import userModel from '../models/User.js';
import followModel from '../models/Follow.js';
import postModel from '../models/Post.js';


async function createPost(req, res) {
  try {
    const newPost = new postModel(req.body);
    await newPost.save();

    res.status(201).json({
        message: 'Post created successfully',
        data: newPost
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getAllPosts(req, res) {
  try {
    const posts = await postModel.find()
      .populate('likes', 'username')
      .populate('retweets', 'username')
      .populate('comments.author.id', 'username');
    if (!posts || posts.length === 0) {
      return res.status(200).json({ message: 'No posts found', data: [] });
    }
    res.status(200).json({
        message: 'Posts retrieved successfully',
        count: posts.length,
        data: posts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


async function getPostByUsername(req, res) {
  try {
    const user = await userModel.findOne({
      username: req.params.username
    });

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    const posts = await postModel.find({ author: user._id })
      .populate('author', 'name username avatar')
      .sort({ createdAt: -1 });

    if (posts.length === 0) {
      return res.status(200).json({
        message: 'No posts found for this author',
        count: 0,
        data: []
      });
    }

    return res.status(200).json({
      message: 'Posts retrieved successfully',
      count: posts.length,
      data: posts
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

async function getPostById(req, res) {
  try {
    const post = await postModel.findById(req.params.id)
        .populate('likes', 'username')  
        .populate('retweets', 'username')
        .populate('comments.user', 'username');
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(200).json({
        message: 'Post retrieved successfully',
        data: post
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


async function updatePost(req, res) {
  try {
    const updatedPost = await postModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({
        message: 'Post updated successfully',
        data: updatedPost
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deletePost(req, res) {
  try {
    const deletedPost = await postModel.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({
        message: 'Post deleted successfully',
        data: deletedPost
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export { createPost, getAllPosts, getPostByUsername, getPostById, updatePost, deletePost };
