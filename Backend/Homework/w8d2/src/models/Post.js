import mongoose from 'mongoose'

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
  return this.constructor.findByIdAndUpdate(this._id, { $addToSet: { likes: userId } }, { new: true });
};

postSchema.methods.removeLike = function(userId) {
  return this.constructor.findByIdAndUpdate(this._id, { $pull: { likes: userId } }, { new: true });
};

// Static method: get feed for user
postSchema.statics.getFeed = async function(userId) {
  const Follow = mongoose.model('Follow');
  
  // Get users that this user follows
  const following = await Follow.find({ follower: userId }).select('following');
  const followingIds = following.map(f => f.following);
  

  
  // Get posts from followed users
  return this.find({ 
    author: { $in: followingIds },
    visibility: { $in: ['public', 'followers'] }
  })
    .populate('author', 'name username avatar')
    .sort({ createdAt: -1 })
    .limit(50);
};

const Post = mongoose.model('Post', postSchema);
export default Post;