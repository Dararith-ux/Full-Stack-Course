# Week 8 Day 2 - Homework Assignment

## Social Network with User Relationships

---

## 📋 Problem

Build a **Social Network API** with comprehensive user relationships, posts, and interactions using MongoDB relationships and population.

**Requirements:**

Your API must include:

1. **Project Setup**
   - Express.js server
   - Mongoose with proper relationships
   - RESTful API structure

2. **User Model** (`models/User.js`)
   - Name (required, 3-50 characters)
   - Username (required, unique, 3-20 characters, alphanumeric + underscore)
   - Email (required, unique, valid email)
   - Password (hashed - use plaintext for now)
   - Avatar URL
   - Bio (max 160 characters)
   - Location
   - Website URL
   - Join date
   - Timestamps
   - Virtual: posts (all user's posts)
   - Virtual: followerCount
   - Virtual: followingCount
   - Virtual: postCount

3. **Follow Model** (`models/Follow.js`)
   - Follower (User reference, required)
   - Following (User reference, required)
   - Timestamps
   - Compound unique index on follower + following

4. **Post Model** (`models/Post.js`)
   - Content (required, 1-280 characters)
   - Author (User reference, required, indexed)
   - Image URL (optional)
   - Likes (array of User references)
   - Retweets (array of User references)
   - Comments (embedded subdocuments)
   - Visibility (enum: public, followers, private)
   - Timestamps
   - Virtual: likeCount
   - Virtual: retweetCount
   - Virtual: commentCount
   - Instance method: addLike(userId)
   - Instance method: removeLike(userId)
   - Static method: getFeed(userId) - posts from followed users

5. **Comment Subdocument** (embedded in Post)
   - Author (nested object with name, username, avatar)
   - Text (required, 1-280 characters)
   - Timestamps

6. **API Endpoints**

   **Users**:
   - POST `/api/users` - Create user (registration)
   - GET `/api/users/:id` - Get user profile with counts
   - PUT `/api/users/:id` - Update user profile
   - GET `/api/users/:id/posts` - Get user's posts
   
   **Follow System**:
   - POST `/api/users/:id/follow` - Follow user
   - DELETE `/api/users/:id/unfollow` - Unfollow user
   - GET `/api/users/:id/followers` - Get followers list
   - GET `/api/users/:id/following` - Get following list
   - GET `/api/users/:id/is-following/:targetId` - Check if following
   
   **Posts**:
   - POST `/api/posts` - Create post
   - GET `/api/posts/:id` - Get single post with author
   - DELETE `/api/posts/:id` - Delete post
   - GET `/api/posts/feed/:userId` - Get user's feed
   - GET `/api/posts/user/:userId` - Get user's posts
   
   **Interactions**:
   - POST `/api/posts/:id/like` - Like post
   - DELETE `/api/posts/:id/unlike` - Unlike post
   - POST `/api/posts/:id/comments` - Add comment
   - DELETE `/api/posts/:postId/comments/:commentId` - Delete comment

7. **Features**
   - Populate author info in posts
   - Populate follower/following user details
   - Virtual population for counts
   - Prevent self-following
   - Prevent duplicate follows
   - Feed algorithm (posts from followed users, sorted by date)

**Save as**: `social-network-api/` folder

---

## 🎯 End Result

Your API should handle:

```bash
# Register user
POST /api/users
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
→ 201: User created

# Get user profile
GET /api/users/:id
→ 200: {
  "_id": "...",
  "name": "John Doe",
  "username": "johndoe",
  "followerCount": 150,
  "followingCount": 75,
  "postCount": 42
}

# Follow user
POST /api/users/:id/follow
{ "followerId": "current_user_id" }
→ 201: Follow created

# Get followers
GET /api/users/:id/followers
→ 200: List of followers with user details

# Create post
POST /api/posts
{
  "content": "Hello Twitter clone!",
  "author": "user_id"
}
→ 201: Post created

# Get feed (posts from followed users)
GET /api/posts/feed/:userId
→ 200: Chronological feed with populated authors

# Like post
POST /api/posts/:id/like
{ "userId": "user_id" }
→ 200: Post liked

# Add comment
POST /api/posts/:id/comments
{
  "authorId": "user_id",
  "text": "Great post!"
}
→ 201: Comment added
```

---

## 💡 Hints

### Project Structure

```
social-network-api/
├── models/
│   ├── User.js
│   ├── Follow.js
│   └── Post.js
├── routes/
│   ├── users.js
│   ├── follows.js
│   └── posts.js
├── config/
│   └── database.js
├── server.js
└── package.json
```

### models/User.js

```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: 3,
    maxlength: 50
  },
  
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    lowercase: true,
    trim: true,
    minlength: 3,
    maxlength: 20,
    match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores']
  },
  
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6
  },
  
  avatar: String,
  
  bio: {
    type: String,
    maxlength: 160
  },
  
  location: String,
  website: String,
  
  joinedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: user's posts
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author'
});

// Virtual: follower count
userSchema.virtual('followerCount', {
  ref: 'Follow',
  localField: '_id',
  foreignField: 'following',
  count: true
});

// Virtual: following count
userSchema.virtual('followingCount', {
  ref: 'Follow',
  localField: '_id',
  foreignField: 'follower',
  count: true
});

// Virtual: post count
userSchema.virtual('postCount', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author',
  count: true
});

module.exports = mongoose.model('User', userSchema);
```

### models/Follow.js

```javascript
const mongoose = require('mongoose');

const followSchema = new mongoose.Schema({
  follower: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  
  following: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate follows and improve queries
followSchema.index({ follower: 1, following: 1 }, { unique: true });

// Prevent self-following
followSchema.pre('save', function(next) {
  if (this.follower.equals(this.following)) {
    next(new Error('Cannot follow yourself'));
  } else {
    next();
  }
});

module.exports = mongoose.model('Follow', followSchema);
```

### models/Post.js

```javascript
const mongoose = require('mongoose');

// Comment subdocument schema
const commentSchema = new mongoose.Schema({
  author: {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    name: String,
    username: String,
    avatar: String
  },
  
  text: {
    type: String,
    required: true,
    minlength: 1,
    maxlength: 280
  }
}, {
  timestamps: true
});

const postSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Post content is required'],
    trim: true,
    minlength: 1,
    maxlength: 280
  },
  
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  
  image: String,
  
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  retweets: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  comments: [commentSchema],
  
  visibility: {
    type: String,
    enum: ['public', 'followers', 'private'],
    default: 'public'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtuals
postSchema.virtual('likeCount').get(function() {
  return this.likes.length;
});

postSchema.virtual('retweetCount').get(function() {
  return this.retweets.length;
});

postSchema.virtual('commentCount').get(function() {
  return this.comments.length;
});

// Instance method: add like
postSchema.methods.addLike = function(userId) {
  if (!this.likes.includes(userId)) {
    this.likes.push(userId);
  }
  return this.save();
};

// Instance method: remove like
postSchema.methods.removeLike = function(userId) {
  this.likes = this.likes.filter(id => !id.equals(userId));
  return this.save();
};

// Static method: get feed for user
postSchema.statics.getFeed = async function(userId) {
  const Follow = mongoose.model('Follow');
  
  // Get users that this user follows
  const following = await Follow.find({ follower: userId }).select('following');
  const followingIds = following.map(f => f.following);
  
  // Include user's own posts
  followingIds.push(userId);
  
  // Get posts from followed users
  return this.find({ 
    author: { $in: followingIds },
    visibility: { $in: ['public', 'followers'] }
  })
    .populate('author', 'name username avatar')
    .sort({ createdAt: -1 })
    .limit(50);
};

module.exports = mongoose.model('Post', postSchema);
```

### routes/users.js (Follow System)

```javascript
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Follow = require('../models/Follow');

// Follow user
router.post('/:id/follow', async (req, res) => {
  try {
    const { followerId } = req.body;
    const targetId = req.params.id;
    
    if (followerId === targetId) {
      return res.status(400).json({ 
        success: false, 
        error: 'Cannot follow yourself' 
      });
    }
    
    // Check if target user exists
    const targetUser = await User.findById(targetId);
    if (!targetUser) {
      return res.status(404).json({ 
        success: false, 
        error: 'User not found' 
      });
    }
    
    // Check if already following
    const existing = await Follow.findOne({
      follower: followerId,
      following: targetId
    });
    
    if (existing) {
      return res.status(400).json({ 
        success: false, 
        error: 'Already following this user' 
      });
    }
    
    const follow = await Follow.create({
      follower: followerId,
      following: targetId
    });
    
    res.status(201).json({ success: true, data: follow });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Unfollow user
router.delete('/:id/unfollow', async (req, res) => {
  try {
    const { followerId } = req.body;
    
    const result = await Follow.findOneAndDelete({
      follower: followerId,
      following: req.params.id
    });
    
    if (!result) {
      return res.status(404).json({ 
        success: false, 
        error: 'Not following this user' 
      });
    }
    
    res.json({ success: true, message: 'Unfollowed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get followers
router.get('/:id/followers', async (req, res) => {
  try {
    const followers = await Follow.find({ following: req.params.id })
      .populate('follower', 'name username avatar bio')
      .sort({ createdAt: -1 });
    
    res.json({ 
      success: true, 
      count: followers.length,
      data: followers.map(f => f.follower)
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get following
router.get('/:id/following', async (req, res) => {
  try {
    const following = await Follow.find({ follower: req.params.id })
      .populate('following', 'name username avatar bio')
      .sort({ createdAt: -1 });
    
    res.json({ 
      success: true, 
      count: following.length,
      data: following.map(f => f.following)
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Check if following
router.get('/:id/is-following/:targetId', async (req, res) => {
  try {
    const follow = await Follow.findOne({
      follower: req.params.id,
      following: req.params.targetId
    });
    
    res.json({ 
      success: true, 
      isFollowing: !!follow 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
```

### routes/posts.js (Feed and Interactions)

```javascript
const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

// Create post
router.post('/', async (req, res) => {
  try {
    const post = await Post.create(req.body);
    const populated = await post.populate('author', 'name username avatar');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get feed
router.get('/feed/:userId', async (req, res) => {
  try {
    const posts = await Post.getFeed(req.params.userId);
    res.json({ 
      success: true, 
      count: posts.length,
      data: posts 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single post
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name username avatar bio');
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        error: 'Post not found' 
      });
    }
    
    res.json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Like post
router.post('/:id/like', async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        error: 'Post not found' 
      });
    }
    
    await post.addLike(userId);
    
    res.json({ 
      success: true, 
      likeCount: post.likeCount 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Unlike post
router.delete('/:id/unlike', async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        error: 'Post not found' 
      });
    }
    
    await post.removeLike(userId);
    
    res.json({ 
      success: true, 
      likeCount: post.likeCount 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add comment
router.post('/:id/comments', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        error: 'Post not found' 
      });
    }
    
    // Get commenter info
    const user = await User.findById(req.body.authorId);
    
    post.comments.push({
      author: {
        id: user._id,
        name: user.name,
        username: user.username,
        avatar: user.avatar
      },
      text: req.body.text
    });
    
    await post.save();
    
    res.status(201).json({ 
      success: true, 
      data: post.comments[post.comments.length - 1]
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Delete comment
router.delete('/:postId/comments/:commentId', async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    
    if (!post) {
      return res.status(404).json({ 
        success: false, 
        error: 'Post not found' 
      });
    }
    
    post.comments.id(req.params.commentId).remove();
    await post.save();
    
    res.json({ 
      success: true, 
      message: 'Comment deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
```

---

## 📤 Submission

1. Complete folder structure with all models and routes
2. Test all endpoints thoroughly
3. Verify relationships work correctly
4. Add to repository: `modules/3-backend/codes/w8d4/social-network-api/`
5. Include README.md with API documentation

**Testing Checklist**:
- [ ] User registration and profile retrieval
- [ ] Follow/unfollow users
- [ ] Get followers/following lists
- [ ] Check following status
- [ ] Create posts
- [ ] Get personalized feed
- [ ] Like/unlike posts
- [ ] Add/delete comments
- [ ] Virtual counts work (follower/following/post counts)
- [ ] Population shows correct user details
- [ ] Prevent self-following
- [ ] Prevent duplicate follows
- [ ] Feed only shows posts from followed users

---

## 🌟 Bonus Challenges (Optional)

1. **Advanced Features**
   - Retweet functionality
   - Hashtag extraction and indexing
   - Mention system (@username)
   - Trending topics

2. **Notifications**
   - Notification model
   - Notify on follow, like, comment
   - Mark notifications as read

3. **Privacy**
   - Block user functionality
   - Private accounts
   - Hide posts from blocked users

4. **Performance**
   - Implement feed caching
   - Pagination for feeds
   - Lazy loading comments

---

**Good luck! 🚀**
