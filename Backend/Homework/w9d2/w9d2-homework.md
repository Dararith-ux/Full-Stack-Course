# Week 9 Day 2 - Homework Assignment

## Complete Error Handling System for Blog API

---

## 📋 Problem

Implement a comprehensive, production-ready error handling system for your Blog API. Replace all try-catch blocks with reusable utilities, create custom error classes, and implement centralized error handling middleware.

**Requirements:**

Your error handling system must include:

1. **Custom Error Class** (`utils/ApiError.js`)
   - Extends Error class
   - Properties: statusCode, message, isOperational
   - Static factory methods: badRequest(), unauthorized(), forbidden(), notFound(), conflict(), internal()
   - Proper error stack capture

2. **Async Handler Wrapper** (`utils/asyncHandler.js`)
   - Wraps async route handlers
   - Automatically catches errors and passes to next()
   - Eliminates need for try-catch blocks

3. **Error Handler Middleware** (`middleware/errorHandler.js`)
   - Centralized error handling
   - Converts Mongoose errors to ApiError
   - Handles CastError (invalid ObjectId)
   - Handles duplicate key errors (11000)
   - Handles ValidationError
   - Handles JWT errors
   - Development vs production error responses
   - Consistent error response format

4. **404 Handler** (`middleware/notFound.js`)
   - Catches undefined routes
   - Returns 404 with message

5. **Update All Controllers**
   - Remove all try-catch blocks
   - Wrap handlers with asyncHandler
   - Use ApiError for all errors
   - Consistent error throwing

6. **Process-Level Handlers** (`server.js`)
   - unhandledRejection handler
   - uncaughtException handler
   - SIGTERM handler (graceful shutdown)

7. **Consistent Error Response Format**
   ```json
   {
     "success": false,
     "message": "Error description",
     "statusCode": 404,
     "stack": "..." // Only in development
   }
   ```

8. **Test All Error Scenarios**
   - Invalid MongoDB ObjectId
   - Resource not found
   - Duplicate entries
   - Validation errors
   - Undefined routes
   - Server errors

**Save as**: Update entire Blog API with error handling system

---

## 🎯 End Result

**Valid Request**:
```bash
GET /api/users/507f1f77bcf86cd799439011

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Resource Not Found**:
```bash
GET /api/users/507f1f77bcf86cd799439011

Response (404):
{
  "success": false,
  "message": "User not found",
  "statusCode": 404
}
```

**Invalid ObjectId**:
```bash
GET /api/users/invalid-id

Response (400):
{
  "success": false,
  "message": "Invalid _id: invalid-id",
  "statusCode": 400
}
```

**Duplicate Email**:
```bash
POST /api/users
{
  "email": "existing@example.com",
  "password": "password123"
}

Response (409):
{
  "success": false,
  "message": "email already exists",
  "statusCode": 409
}
```

**Validation Error**:
```bash
POST /api/posts
{
  "title": "Hi",
  "content": "Too short"
}

Response (400):
{
  "success": false,
  "message": "Title must be 10-200 characters. Content must be at least 100 characters",
  "statusCode": 400
}
```

**Route Not Found**:
```bash
GET /api/invalid-route

Response (404):
{
  "success": false,
  "message": "Route /api/invalid-route not found",
  "statusCode": 404
}
```

---

## 💡 Hints

**Getting Started:**

1. Create utility files first (ApiError, asyncHandler)
2. Create middleware (errorHandler, notFound)
3. Update app.js to use error middleware
4. Refactor one controller at a time
5. Test each change

**Custom Error Class** (`utils/ApiError.js`):

```javascript
/**
 * Custom API Error class
 * Extends built-in Error class with statusCode
 */
class ApiError extends Error {
  /**
   * @param {number} statusCode - HTTP status code
   * @param {string} message - Error message
   * @param {boolean} isOperational - Is this an operational error?
   */
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    
    // Capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
  
  /**
   * Create 400 Bad Request error
   */
  static badRequest(msg = 'Bad Request') {
    return new ApiError(400, msg);
  }
  
  /**
   * Create 401 Unauthorized error
   */
  static unauthorized(msg = 'Unauthorized') {
    return new ApiError(401, msg);
  }
  
  /**
   * Create 403 Forbidden error
   */
  static forbidden(msg = 'Forbidden') {
    return new ApiError(403, msg);
  }
  
  /**
   * Create 404 Not Found error
   */
  static notFound(msg = 'Resource not found') {
    return new ApiError(404, msg);
  }
  
  /**
   * Create 409 Conflict error
   */
  static conflict(msg = 'Conflict') {
    return new ApiError(409, msg);
  }
  
  /**
   * Create 500 Internal Server Error
   */
  static internal(msg = 'Internal Server Error') {
    return new ApiError(500, msg, false);  // Not operational
  }
}

module.exports = ApiError;
```

**Async Handler Wrapper** (`utils/asyncHandler.js`):

```javascript
/**
 * Async handler wrapper
 * Catches errors in async route handlers and passes to next()
 * 
 * @param {Function} fn - Async route handler function
 * @returns {Function} Express middleware function
 * 
 * @example
 * router.get('/users', asyncHandler(async (req, res) => {
 *   const users = await User.find();
 *   res.json(users);
 * }));
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = asyncHandler;
```

**Error Handler Middleware** (`middleware/errorHandler.js`):

```javascript
const ApiError = require('../utils/ApiError');

/**
 * Centralized error handling middleware
 * Converts various error types to ApiError and sends response
 * 
 * @param {Error} err - Error object
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Express next function
 */
const errorHandler = (err, req, res, next) => {
  let error = err;
  
  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error Details:');
    console.error('Name:', err.name);
    console.error('Message:', err.message);
    console.error('Stack:', err.stack);
  }
  
  // Convert to ApiError if not already
  if (!(error instanceof ApiError)) {
    // Mongoose CastError (Invalid ObjectId)
    if (err.name === 'CastError') {
      const message = `Invalid ${err.path}: ${err.value}`;
      error = ApiError.badRequest(message);
    }
    // Mongoose Duplicate Key Error
    else if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0];
      const value = err.keyValue[field];
      const message = `${field} already exists`;
      error = ApiError.conflict(message);
    }
    // Mongoose Validation Error
    else if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors)
        .map(e => e.message)
        .join('. ');
      error = ApiError.badRequest(messages);
    }
    // JWT JsonWebTokenError
    else if (err.name === 'JsonWebTokenError') {
      error = ApiError.unauthorized('Invalid token. Please login again');
    }
    // JWT TokenExpiredError
    else if (err.name === 'TokenExpiredError') {
      error = ApiError.unauthorized('Token expired. Please login again');
    }
    // Multer File Size Error
    else if (err.code === 'LIMIT_FILE_SIZE') {
      error = ApiError.badRequest('File size too large. Maximum size is 5MB');
    }
    // Default to 500 Internal Server Error
    else {
      const message = err.message || 'Internal Server Error';
      error = ApiError.internal(message);
    }
  }
  
  // Build error response
  const response = {
    success: false,
    message: error.message,
    statusCode: error.statusCode
  };
  
  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }
  
  // Send response
  res.status(error.statusCode || 500).json(response);
};

module.exports = errorHandler;
```

**404 Handler** (`middleware/notFound.js`):

```javascript
const ApiError = require('../utils/ApiError');

/**
 * 404 Not Found handler
 * Catches all undefined routes
 */
const notFound = (req, res, next) => {
  const message = `Route ${req.originalUrl} not found`;
  next(ApiError.notFound(message));
};

module.exports = notFound;
```

**Update Controllers** (Example: `controllers/userController.js`):

```javascript
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');

/**
 * Get all users
 * @route GET /api/users
 * @access Public
 */
exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  
  res.json({
    success: true,
    count: users.length,
    data: users
  });
});

/**
 * Get user by ID
 * @route GET /api/users/:id
 * @access Public
 */
exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  
  if (!user) {
    throw ApiError.notFound(`User with ID ${req.params.id} not found`);
  }
  
  res.json({
    success: true,
    data: user
  });
});

/**
 * Create user
 * @route POST /api/users
 * @access Public
 */
exports.createUser = asyncHandler(async (req, res) => {
  const { email } = req.body;
  
  // Check if email already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw ApiError.conflict('Email already registered');
  }
  
  const user = await User.create(req.body);
  
  // Remove password from response
  user.password = undefined;
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: user
  });
});

/**
 * Update user
 * @route PUT /api/users/:id
 * @access Public
 */
exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  
  // Check email uniqueness if changing email
  if (req.body.email && req.body.email !== user.email) {
    const emailExists = await User.findOne({ email: req.body.email });
    if (emailExists) {
      throw ApiError.conflict('Email already in use');
    }
  }
  
  // Update user
  Object.assign(user, req.body);
  await user.save();
  
  // Remove password
  user.password = undefined;
  
  res.json({
    success: true,
    message: 'User updated successfully',
    data: user
  });
});

/**
 * Delete user
 * @route DELETE /api/users/:id
 * @access Public
 */
exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  
  await user.deleteOne();
  
  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});
```

**Update Post Controller** (`controllers/postController.js`):

```javascript
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const Post = require('../models/Post');
const Category = require('../models/Category');

exports.getAllPosts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category, status } = req.query;
  
  const query = {};
  if (category) query.category = category;
  if (status) query.status = status;
  
  const posts = await Post.find(query)
    .populate('author', 'name email')
    .populate('category', 'name slug')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const count = await Post.countDocuments(query);
  
  res.json({
    success: true,
    count: posts.length,
    totalPages: Math.ceil(count / limit),
    currentPage: parseInt(page),
    data: posts
  });
});

exports.getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate('author', 'name email avatar')
    .populate('category', 'name slug description')
    .populate('comments');
  
  if (!post) {
    throw ApiError.notFound('Post not found');
  }
  
  // Increment views
  post.views += 1;
  await post.save();
  
  res.json({
    success: true,
    data: post
  });
});

exports.createPost = asyncHandler(async (req, res) => {
  const { category } = req.body;
  
  // Verify category exists
  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    throw ApiError.notFound('Category not found');
  }
  
  const post = await Post.create(req.body);
  
  await post.populate('author category');
  
  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: post
  });
});

exports.updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  if (!post) {
    throw ApiError.notFound('Post not found');
  }
  
  // If updating category, verify it exists
  if (req.body.category) {
    const categoryExists = await Category.findById(req.body.category);
    if (!categoryExists) {
      throw ApiError.notFound('Category not found');
    }
  }
  
  Object.assign(post, req.body);
  await post.save();
  
  await post.populate('author category');
  
  res.json({
    success: true,
    message: 'Post updated successfully',
    data: post
  });
});

exports.deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  if (!post) {
    throw ApiError.notFound('Post not found');
  }
  
  // Delete associated comments
  await Comment.deleteMany({ post: post._id });
  
  await post.deleteOne();
  
  res.json({
    success: true,
    message: 'Post and associated comments deleted successfully'
  });
});
```

**Update app.js**:

```javascript
const express = require('express');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/upload', uploadRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler (MUST be after all routes)
app.use(notFound);

// Error handler (MUST be last middleware)
app.use(errorHandler);

module.exports = app;
```

**Update server.js**:

```javascript
const config = require('./config');
const app = require('./app');
const connectDB = require('./config/database');

// Connect to database
connectDB();

// Start server
const server = app.listen(config.server.port, () => {
  console.log(`
╔════════════════════════════════════════╗
║   Blog API Server                      ║
╠════════════════════════════════════════╣
║   Environment: ${config.env.padEnd(24)} ║
║   Port:        ${config.server.port.toString().padEnd(24)} ║
║   Database:    Connected               ║
╚════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! Shutting down...');
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);
  
  // Close server & exit
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! Shutting down...');
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);
  
  // Exit immediately
  process.exit(1);
});

// Graceful shutdown on SIGTERM
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received');
  console.log('Closing server gracefully...');
  
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
```

**Common Pitfalls to Avoid:**

- ❌ Not wrapping async handlers with asyncHandler
- ❌ Mixing try-catch with asyncHandler (use one pattern)
- ❌ Not throwing errors (just returning error response)
- ❌ Putting error handler before routes
- ❌ Not using ApiError consistently
- ❌ Exposing stack traces in production
- ❌ Not handling process-level errors
- ❌ Inconsistent error response format

---

## 📤 Submission

1. Create all utility files and middleware
2. Refactor all controllers to use asyncHandler and ApiError
3. Update app.js with error handlers
4. Update server.js with process handlers
5. Test all error scenarios
6. Verify development mode shows stack traces
7. Verify production mode hides stack traces
8. Submit your updated repository

---

## 🌟 Bonus Challenges (Optional)

1. **Error Logging Service**
   ```bash
   npm install winston
   ```
   
   ```javascript
   // utils/logger.js
   const winston = require('winston');
   
   const logger = winston.createLogger({
     level: 'error',
     format: winston.format.json(),
     transports: [
       new winston.transports.File({ filename: 'error.log' })
     ]
   });
   
   // In errorHandler
   logger.error({
     message: err.message,
     stack: err.stack,
     timestamp: new Date().toISOString()
   });
   ```

2. **Error Reporting (Sentry)**
   ```bash
   npm install @sentry/node
   ```
   
   Send errors to Sentry for monitoring

3. **Rate Limit Errors**
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100,
     handler: (req, res) => {
       throw ApiError.tooManyRequests('Too many requests');
     }
   });
   ```

4. **Custom Error Pages**
   ```javascript
   // Render HTML error pages
   const errorHandler = (err, req, res, next) => {
     if (req.accepts('html')) {
       res.render('error', { error: err });
     } else {
       res.json({ error: err.message });
     }
   };
   ```

---

## ✅ Testing Checklist

Test all error scenarios:

- [ ] Invalid MongoDB ObjectId returns 400
- [ ] Non-existent resource returns 404
- [ ] Duplicate email returns 409
- [ ] Validation errors return 400 with messages
- [ ] Undefined route returns 404
- [ ] All controllers use asyncHandler
- [ ] All errors use ApiError
- [ ] Error responses are consistent
- [ ] Stack traces only show in development
- [ ] Process handlers log and exit properly
- [ ] No unhandled promise rejections
- [ ] No uncaught exceptions crash the app

Your error handling is complete when all errors are caught, logged, and returned in a consistent format!
