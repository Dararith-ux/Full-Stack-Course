# Week 8 Day 4 - Homework Assignment

## Add Comprehensive Validation to Blog API

---

## 📋 Problem

Add complete input validation and sanitization to your Blog API from yesterday's homework. Every endpoint must validate and sanitize all inputs to ensure data integrity and security.

**Requirements:**

Your validation system must include:

1. **Validation Middleware** (`middleware/validation.js`)
   - Centralized validation error handler
   - Formatted error responses
   - Field-level error messages

2. **User Validators** (`validators/userValidators.js`)
   - Registration validation (name, email, password, confirmPassword)
   - Login validation
   - Update profile validation
   - Strong password requirements
   - Duplicate email checking

3. **Post Validators** (`validators/postValidators.js`)
   - Create post validation (title, content, category, tags, status, featured, publishAt)
   - Update post validation
   - Get posts query validation (page, limit, sort, status, category, search)
   - Post ID parameter validation

4. **Category Validators** (`validators/categoryValidators.js`)
   - Create category validation (name, slug, description)
   - Update category validation
   - Unique slug validation
   - ID parameter validation

5. **Comment Validators** (`validators/commentValidators.js`)
   - Create comment validation (content, author)
   - Update comment validation
   - Post and comment ID validation

6. **Sanitization**
   - Trim all string inputs
   - Normalize emails
   - Escape HTML in text fields
   - Convert types properly (numbers, booleans, dates)

7. **Route Integration**
   - Apply validators to all routes
   - Proper validation order (params → body → query)

**Save as**: Update existing Blog API files with validation

---

## 🎯 End Result

Your Blog API should reject invalid requests with clear error messages:

**Invalid Registration Request**:
```json
POST /api/users/register
{
  "name": "Jo",
  "email": "invalid-email",
  "password": "weak",
  "confirmPassword": "different"
}

Response (400):
{
  "success": false,
  "errors": [
    {
      "field": "name",
      "message": "Name must be at least 3 characters"
    },
    {
      "field": "email",
      "message": "Invalid email address"
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters"
    },
    {
      "field": "password",
      "message": "Password must contain uppercase, lowercase, number, and special character"
    },
    {
      "field": "confirmPassword",
      "message": "Passwords do not match"
    }
  ]
}
```

**Invalid Post Creation**:
```json
POST /api/posts
{
  "title": "Short",
  "content": "Too short",
  "category": "invalid-id",
  "tags": [],
  "status": "invalid-status"
}

Response (400):
{
  "success": false,
  "errors": [
    {
      "field": "title",
      "message": "Title must be 10-200 characters"
    },
    {
      "field": "content",
      "message": "Content must be at least 100 characters"
    },
    {
      "field": "category",
      "message": "Invalid category ID"
    },
    {
      "field": "tags",
      "message": "Must provide 1-10 tags"
    },
    {
      "field": "status",
      "message": "Status must be one of: draft, published, archived"
    }
  ]
}
```

---

## 💡 Hints

**Getting Started:**

1. Install express-validator:
   ```bash
   npm install express-validator
   ```

2. Create `middleware/validation.js` first
3. Create validators in `validators/` directory
4. Update routes to use validators
5. Test each endpoint with invalid data

**Validation Middleware** (`middleware/validation.js`):

```javascript
const { validationResult } = require('express-validator');

/**
 * Centralized validation error handler
 * Checks validation results and formats errors
 */
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // Format errors for clean response
    const formattedErrors = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg
    }));
    
    return res.status(400).json({
      success: false,
      errors: formattedErrors
    });
  }
  
  next();
};
```

**User Validators** (`validators/userValidators.js`):

```javascript
const { body } = require('express-validator');
const { validate } = require('../middleware/validation');
const User = require('../models/User');

/**
 * Validation rules for user registration
 */
exports.registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 3, max: 50 })
    .withMessage('Name must be 3-50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (email) => {
      const user = await User.findOne({ email });
      if (user) {
        throw new Error('Email already registered');
      }
      return true;
    }),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage('Password must contain uppercase, lowercase, number, and special character'),
  
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),
  
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio must not exceed 500 characters'),
  
  validate
];

/**
 * Validation rules for user login
 */
exports.loginValidation = [
  body('email')
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Invalid email address'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  validate
];

/**
 * Validation rules for updating user profile
 */
exports.updateUserValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Name must be 3-50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  
  body('email')
    .optional()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage('Invalid email address')
    .custom(async (email, { req }) => {
      const user = await User.findOne({ 
        email, 
        _id: { $ne: req.params.id } 
      });
      if (user) {
        throw new Error('Email already in use');
      }
      return true;
    }),
  
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio must not exceed 500 characters'),
  
  body('avatar')
    .optional()
    .isURL()
    .withMessage('Avatar must be a valid URL'),
  
  validate
];
```

**Post Validators** (`validators/postValidators.js`):

```javascript
const { body, param, query } = require('express-validator');
const { validate } = require('../middleware/validation');

/**
 * Validation rules for creating a post
 */
exports.createPostValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 10, max: 200 })
    .withMessage('Title must be 10-200 characters'),
  
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ min: 100 })
    .withMessage('Content must be at least 100 characters'),
  
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Excerpt must not exceed 300 characters'),
  
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isMongoId()
    .withMessage('Invalid category ID'),
  
  body('tags')
    .isArray({ min: 1, max: 10 })
    .withMessage('Must provide 1-10 tags'),
  
  body('tags.*')
    .trim()
    .toLowerCase()
    .isLength({ min: 2, max: 20 })
    .withMessage('Each tag must be 2-20 characters')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Tags can only contain lowercase letters, numbers, and hyphens'),
  
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Status must be one of: draft, published, archived'),
  
  body('featured')
    .optional()
    .isBoolean()
    .withMessage('Featured must be a boolean')
    .toBoolean(),
  
  body('featuredImage')
    .optional()
    .isURL()
    .withMessage('Featured image must be a valid URL'),
  
  body('publishAt')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format')
    .toDate()
    .custom((date) => {
      if (new Date(date) < new Date()) {
        throw new Error('Publish date must be in the future');
      }
      return true;
    }),
  
  validate
];

/**
 * Validation rules for updating a post
 */
exports.updatePostValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  
  body('title')
    .optional()
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('Title must be 10-200 characters'),
  
  body('content')
    .optional()
    .trim()
    .isLength({ min: 100 })
    .withMessage('Content must be at least 100 characters'),
  
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Excerpt must not exceed 300 characters'),
  
  body('category')
    .optional()
    .isMongoId()
    .withMessage('Invalid category ID'),
  
  body('tags')
    .optional()
    .isArray({ min: 1, max: 10 })
    .withMessage('Must provide 1-10 tags'),
  
  body('tags.*')
    .optional()
    .trim()
    .toLowerCase()
    .isLength({ min: 2, max: 20 })
    .matches(/^[a-z0-9-]+$/),
  
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']),
  
  body('featured')
    .optional()
    .isBoolean()
    .toBoolean(),
  
  body('featuredImage')
    .optional()
    .isURL(),
  
  validate
];

/**
 * Validation rules for getting posts with query parameters
 */
exports.getPostsValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer')
    .toInt(),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
    .toInt(),
  
  query('sort')
    .optional()
    .isIn(['title', '-title', 'createdAt', '-createdAt', 'views', '-views', 'likes', '-likes'])
    .withMessage('Invalid sort field'),
  
  query('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Invalid status'),
  
  query('category')
    .optional()
    .isMongoId()
    .withMessage('Invalid category ID'),
  
  query('tag')
    .optional()
    .trim()
    .toLowerCase(),
  
  query('search')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('Search query must be at least 2 characters'),
  
  query('featured')
    .optional()
    .isBoolean()
    .toBoolean(),
  
  validate
];

/**
 * Validation rules for post ID parameter
 */
exports.postIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid post ID'),
  
  validate
];
```

**Category Validators** (`validators/categoryValidators.js`):

```javascript
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');
const Category = require('../models/Category');

/**
 * Validation rules for creating a category
 */
exports.createCategoryValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Category name must be 2-50 characters'),
  
  body('slug')
    .trim()
    .notEmpty()
    .withMessage('Slug is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Slug must be 2-50 characters')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug can only contain lowercase letters, numbers, and hyphens')
    .custom(async (slug) => {
      const category = await Category.findOne({ slug });
      if (category) {
        throw new Error('Slug already exists');
      }
      return true;
    }),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters'),
  
  body('color')
    .optional()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .withMessage('Color must be a valid hex color code'),
  
  validate
];

/**
 * Validation rules for updating a category
 */
exports.updateCategoryValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid category ID'),
  
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Category name must be 2-50 characters'),
  
  body('slug')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Slug must be 2-50 characters')
    .matches(/^[a-z0-9-]+$/)
    .withMessage('Slug can only contain lowercase letters, numbers, and hyphens')
    .custom(async (slug, { req }) => {
      const category = await Category.findOne({ 
        slug, 
        _id: { $ne: req.params.id } 
      });
      if (category) {
        throw new Error('Slug already in use');
      }
      return true;
    }),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters'),
  
  body('color')
    .optional()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .withMessage('Color must be a valid hex color code'),
  
  validate
];

/**
 * Validation rules for category ID parameter
 */
exports.categoryIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid category ID'),
  
  validate
];
```

**Comment Validators** (`validators/commentValidators.js`):

```javascript
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');

/**
 * Validation rules for creating a comment
 */
exports.createCommentValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Comment content is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Comment must be 10-1000 characters'),
  
  body('author')
    .notEmpty()
    .withMessage('Author is required')
    .isMongoId()
    .withMessage('Invalid author ID'),
  
  body('post')
    .notEmpty()
    .withMessage('Post ID is required')
    .isMongoId()
    .withMessage('Invalid post ID'),
  
  validate
];

/**
 * Validation rules for updating a comment
 */
exports.updateCommentValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
  
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Comment content is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Comment must be 10-1000 characters'),
  
  validate
];

/**
 * Validation rules for comment ID parameter
 */
exports.commentIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid comment ID'),
  
  validate
];
```

**Update Routes** (Example: `routes/postRoutes.js`):

```javascript
const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const {
  createPostValidation,
  updatePostValidation,
  getPostsValidation,
  postIdValidation
} = require('../validators/postValidators');

// GET /api/posts - Get all posts with validation
router.get('/', getPostsValidation, postController.getAllPosts);

// GET /api/posts/:id - Get single post
router.get('/:id', postIdValidation, postController.getPostById);

// POST /api/posts - Create post
router.post('/', createPostValidation, postController.createPost);

// PUT /api/posts/:id - Update post
router.put('/:id', updatePostValidation, postController.updatePost);

// DELETE /api/posts/:id - Delete post
router.delete('/:id', postIdValidation, postController.deletePost);

module.exports = router;
```

**Common Pitfalls to Avoid:**

- ❌ Not calling `validate` middleware after validation rules
- ❌ Not using `trim()` on strings (whitespace issues)
- ❌ Not using `normalizeEmail()` on email fields
- ❌ Not converting types (toInt, toFloat, toBoolean)
- ❌ Wrong validation order (put param validation before body)
- ❌ Not testing with invalid data
- ❌ Not handling async custom validators properly
- ❌ Forgetting to check for existing records (duplicates)

---

## 📤 Submission

1. Update your Blog API with all validators
2. Test each endpoint with invalid data
3. Verify error messages are clear and helpful
4. Ensure all inputs are sanitized
5. Submit your updated repository

---

## 🌟 Bonus Challenges (Optional)

If you finish early, try these additional challenges:

1. **Password Strength Validator**
   ```javascript
   // Create reusable password strength validator
   const passwordStrength = require('validator');
   
   body('password')
     .custom((password) => {
       const strength = passwordStrength.isStrongPassword(password, {
         minLength: 8,
         minLowercase: 1,
         minUppercase: 1,
         minNumbers: 1,
         minSymbols: 1
       });
       if (!strength) {
         throw new Error('Password is too weak');
       }
       return true;
     });
   ```

2. **Rate Limiting Validation**
   ```javascript
   // Add rate limiting to prevent spam
   const rateLimit = require('express-rate-limit');
   
   const createAccountLimiter = rateLimit({
     windowMs: 60 * 60 * 1000, // 1 hour
     max: 5, // 5 requests per hour
     message: 'Too many accounts created, please try again later'
   });
   
   router.post('/register', createAccountLimiter, registerValidation, ...);
   ```

3. **Conditional Validation**
   ```javascript
   // Validate fields based on other field values
   body('publishAt')
     .if(body('status').equals('published'))
     .notEmpty()
     .withMessage('Publish date required for published posts')
     .isISO8601()
     .toDate();
   
   body('featuredImage')
     .if(body('featured').equals('true'))
     .notEmpty()
     .withMessage('Featured image required for featured posts');
   ```

4. **Custom Sanitization Middleware**
   ```javascript
   // Global XSS protection
   const sanitizeHtml = require('sanitize-html');
   
   const xssProtection = (req, res, next) => {
     const sanitize = (obj) => {
       for (let key in obj) {
         if (typeof obj[key] === 'string') {
           obj[key] = sanitizeHtml(obj[key], {
             allowedTags: [],
             allowedAttributes: {}
           });
         } else if (typeof obj[key] === 'object') {
           sanitize(obj[key]);
         }
       }
     };
     
     if (req.body) sanitize(req.body);
     if (req.query) sanitize(req.query);
     if (req.params) sanitize(req.params);
     
     next();
   };
   
   app.use(xssProtection);
   ```

---

## ✅ Testing Checklist

Test your validation by sending invalid data to each endpoint:

- [ ] User registration with invalid email
- [ ] User registration with weak password
- [ ] User registration with mismatched passwords
- [ ] User registration with duplicate email
- [ ] Post creation with missing required fields
- [ ] Post creation with short title/content
- [ ] Post creation with invalid category ID
- [ ] Post creation with too many tags
- [ ] Post creation with invalid status
- [ ] Post update with invalid data
- [ ] Category creation with duplicate slug
- [ ] Comment creation with short content
- [ ] Query parameters out of range (page, limit)
- [ ] Invalid MongoDB ObjectIDs in URL parameters
- [ ] HTML injection attempts in text fields

All tests should return 400 status with clear error messages!
