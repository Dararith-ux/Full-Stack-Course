import userModel from '../models/User.js';
import mongoose from 'mongoose';
import followModel from '../models/Follow.js';


async function createUser(req, res) {
  try {
    const newUser = new userModel(req.body);
    await newUser.save();

    res.status(201).json({
        message: 'User created successfully',
        data: newUser
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


async function getAllUser (req, res) {
  try {
    const users = await userModel.find();
    if (!users || users.length === 0) {
      return res.status(200).json({ message: 'User not found', data: [] });
    }
    res.status(200).json({
        message: 'Users retrieved successfully',
        count: users.length,
        data: users
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getUserByUsername(req, res) {
  try {
    const user = await userModel.findOne({ username: req.params.username })
              .populate('followerCount')
              .populate('followingCount')
              .populate('postCount');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({
        message: 'User retrieved successfully',
        data: user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const user = await userModel.findById(req.params.id)
              .populate('followerCount')
              .populate('followingCount')
              .populate('postCount');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({
        message: 'User retrieved successfully',
        data: user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}



async function updateUser(req, res) {
  try {
    const updatedUser = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({
        message: 'User updated successfully',
        data: updatedUser
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deleteUser(req, res) {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({
        message: 'User deleted successfully',
        data: deletedUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function followUser(req, res) {
  try {
    const { followerId } = req.body;
    const targetId = req.params.id

    if(followerId === targetId) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }
    const targetUser = await userModel.findById(targetId);
    if (!targetUser) {
      return res.status(404).json({ message: 'Target user not found' });
    }

    if (!mongoose.isObjectIdOrHexString(followerId)) {
      return res.status(400).json({ message: 'A valid followerId is required' });
    }
    if (!await userModel.exists({ _id: followerId })) {
      return res.status(404).json({ message: 'Follower not found' });
    }
    const existingFollow = await followModel.findOne({ follower: followerId, following: targetId });
    if (existingFollow) {
      return res.status(400).json({ message: 'You are already following this user' });
    }
    const follow = new followModel({ follower: followerId, following: targetId });
    await follow.save();

    res.status(201).json({
        message: 'Followed user successfully',
        data: follow
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}



async function unfollowUser(req, res) {
  try {
    const { followerId } = req.body;
    const targetId = req.params.id

    if(followerId === targetId) {
      return res.status(400).json({ message: 'You cannot unfollow yourself' });
    }
    const targetUser = await userModel.findById(targetId);
    if (!targetUser) {
      return res.status(404).json({ message: 'Target user not found' });
    }

    const existingFollow = await followModel.findOneAndDelete({ follower: followerId, following: targetId });
    if (!existingFollow) {
      return res.status(400).json({ message: 'You are not following this user' });
    }

    res.status(200).json({
        message: 'Unfollowed user successfully',
        data: existingFollow
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getFollowers(req, res) {
  try {
    const userId = req.params.id;
    const followers = await followModel.find({ following: userId }).populate('follower', 'name username avatar bio');
    res.status(200).json({
        message: 'Followers retrieved successfully',
        count: followers.length,
        data: followers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getFollowing(req, res) {
  try {
    const userId = req.params.id;
    const following = await followModel.find({ follower: userId }).populate('following', 'name username avatar bio');
    res.status(200).json({
        message: 'Following retrieved successfully',
        count: following.length,
        data: following
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export { createUser, getAllUser, getUserById, getUserByUsername, updateUser, deleteUser, followUser, unfollowUser, getFollowers, getFollowing };



export async function isFollowing(req, res) {
  const relationship = await followModel.exists({ follower: req.params.id, following: req.params.targetId });
  res.json({ isFollowing: Boolean(relationship) });
}
