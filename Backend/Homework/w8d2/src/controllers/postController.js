import userModel from '../models/User.js';
import mongoose from 'mongoose';
import postModel from '../models/Post.js';


async function createPost(req, res) {
  try {
    const newPost = new postModel(req.body);
    if (!await userModel.exists({ _id: newPost.author })) {
      return res.status(404).json({ message: 'Author not found' });
    }
    await newPost.save();
    await newPost.populate('author', 'name username avatar');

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
    const posts = await postModel.find().populate('author', 'name username avatar')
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
        .populate('author', 'name username avatar')
        .populate('comments.author.id', 'username');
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
    const updatedPost = await postModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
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

export async function getPostsByUser(req, res) {
  const id = req.params.userId ?? req.params.id;
  if (!await userModel.exists({ _id: id })) return res.status(404).json({ message: 'User not found' });
  const posts = await postModel.find({ author: id }).populate('author', 'name username avatar').sort({ createdAt: -1 });
  res.json({ count: posts.length, data: posts });
}

export async function getFeed(req, res) {
  if (!await userModel.exists({ _id: req.params.userId })) return res.status(404).json({ message: 'User not found' });
  const posts = await postModel.getFeed(req.params.userId);
  res.json({ count: posts.length, data: posts });
}

export async function changeLike(req, res) {
  const userId = req.body?.userId;
  if (!mongoose.isObjectIdOrHexString(userId)) return res.status(400).json({ message: 'A valid userId is required' });
  if (!await userModel.exists({ _id: userId })) return res.status(404).json({ message: 'User not found' });
  const post = await postModel.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const updated = req.method === 'POST' ? await post.addLike(userId) : await post.removeLike(userId);
  if (!updated) return res.status(404).json({ message: 'Post not found' });
  res.json({ likeCount: updated.likeCount });
}

export async function addComment(req, res) {
  const { authorId, text } = req.body ?? {};
  if (!mongoose.isObjectIdOrHexString(authorId)) return res.status(400).json({ message: 'A valid authorId is required' });
  const author = await userModel.findById(authorId).select('name username avatar');
  if (!author) return res.status(404).json({ message: 'Author not found' });
  const comment = { _id: new mongoose.Types.ObjectId(), author: { id: author._id, name: author.name, username: author.username, avatar: author.avatar }, text };
  const post = await postModel.findByIdAndUpdate(req.params.id, { $push: { comments: comment } }, { new: true, runValidators: true });
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.status(201).json({ data: post.comments.id(comment._id) });
}

export async function deleteComment(req, res) {
  const { postId, commentId } = req.params;
  const result = await postModel.updateOne({ _id: postId, 'comments._id': commentId }, { $pull: { comments: { _id: commentId } } });
  if (!result.matchedCount) return res.status(404).json({ message: 'Post or comment not found' });
  res.json({ message: 'Comment deleted successfully' });
}
