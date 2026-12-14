# Week 8 Day 5 - Homework Assignment

## Image Upload System for Blog API

---

## 📋 Problem

Add complete image upload functionality to your Blog API. Users should be able to upload profile pictures, post featured images, and post galleries. Implement validation, storage, serving, and deletion of uploaded images.

**Requirements:**

Your image upload system must include:

1. **Upload Middleware** (`middleware/upload.js`)
   - Multer configuration with disk storage
   - Custom filename generation (unique names)
   - Separate folders for different upload types (users, posts)
   - File type validation (images only)
   - File size validation (5MB max)
   - Create directories if they don't exist

2. **Upload Controller** (`controllers/uploadController.js`)
   - Upload single image (featured image, profile picture)
   - Upload multiple images (post gallery, up to 10 images)
   - Delete uploaded image
   - Return complete file information (URL, size, filename)

3. **Upload Routes** (`routes/uploadRoutes.js`)
   - POST /api/upload/image - Single image upload
   - POST /api/upload/images - Multiple images upload
   - DELETE /api/upload/:filename - Delete image

4. **Static File Serving**
   - Serve uploaded images from `/uploads` path
   - Images accessible via URL

5. **Model Integration**
   - Update User model with `avatar` field (image URL)
   - Update Post model with `featuredImage` field
   - Update Post model with `gallery` field (array of image URLs)

6. **User Profile Picture Upload**
   - POST /api/users/:id/avatar
   - Upload and save avatar URL to user
   - Delete old avatar when uploading new one

7. **Post Image Upload**
   - POST /api/posts/:id/featured-image
   - POST /api/posts/:id/gallery
   - Delete post images when post is deleted

8. **Error Handling**
   - Multer error handling (file size, file count)
   - File type validation errors
   - File not found errors

9. **Validation**
   - Only accept image files (JPEG, PNG, GIF, WebP)
   - Maximum 5MB per file
   - Maximum 10 files for multiple upload
   - Sanitize filenames (prevent directory traversal)

10. **Security**
    - Prevent directory traversal attacks
    - Validate file types by extension AND mime type
    - Store files outside source code directory
    - Don't expose full server paths

**Save as**: Update Blog API with file upload functionality

---

## 🎯 End Result

**Upload Single Image**:
```bash
POST /api/upload/image
Content-Type: multipart/form-data
Body: image=<file>

Response (201):
{
  "success": true,
  "message": "Image uploaded successfully",
  "data": {
    "filename": "image-1708533600000-123456789.jpg",
    "originalName": "photo.jpg",
    "size": 245678,
    "mimetype": "image/jpeg",
    "url": "http://localhost:5000/uploads/image-1708533600000-123456789.jpg",
    "path": "uploads/image-1708533600000-123456789.jpg"
  }
}
```

**Upload Multiple Images**:
```bash
POST /api/upload/images
Content-Type: multipart/form-data
Body: images=<file1>, images=<file2>, images=<file3>

Response (201):
{
  "success": true,
  "message": "3 images uploaded successfully",
  "data": {
    "count": 3,
    "files": [
      {
        "filename": "image-1708533600000-111.jpg",
        "originalName": "photo1.jpg",
        "size": 123456,
        "url": "http://localhost:5000/uploads/image-1708533600000-111.jpg"
      },
      ...
    ]
  }
}
```

**Delete Image**:
```bash
DELETE /api/upload/image-1708533600000-123456789.jpg

Response (200):
{
  "success": true,
  "message": "File deleted successfully",
  "filename": "image-1708533600000-123456789.jpg"
}
```

**Update User Avatar**:
```bash
POST /api/users/507f1f77bcf86cd799439011/avatar
Content-Type: multipart/form-data
Body: avatar=<file>

Response (200):
{
  "success": true,
  "message": "Avatar updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "http://localhost:5000/uploads/users/avatar-1708533600000.jpg"
  }
}
```

---

## 💡 Hints

**Getting Started:**

1. Install Multer:
   ```bash
   npm install multer
   ```

2. Create upload directory structure:
   ```
   uploads/
   ├── posts/
   └── users/
   ```

3. Update `.gitignore`:
   ```
   uploads/*
   !uploads/.gitkeep
   ```

**Upload Middleware** (`middleware/upload.js`):

```javascript
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create upload directories
const uploadDirs = ['./uploads', './uploads/posts', './uploads/users'];

uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Disk storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Determine folder based on route
    let uploadPath = 'uploads';
    
    if (req.baseUrl.includes('/posts') || req.originalUrl.includes('/posts')) {
      uploadPath = 'uploads/posts';
    } else if (req.baseUrl.includes('/users') || req.originalUrl.includes('/users')) {
      uploadPath = 'uploads/users';
    }
    
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // Sanitize filename: remove special characters
    const sanitized = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    
    // Generate unique filename: fieldname-timestamp-random.ext
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(sanitized);
    const basename = path.basename(sanitized, ext);
    
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// File filter: accept only images
const imageFilter = (req, file, cb) => {
  // Allowed extensions
  const allowedExt = /jpeg|jpg|png|gif|webp/;
  
  // Check extension
  const extname = allowedExt.test(path.extname(file.originalname).toLowerCase());
  
  // Check mime type
  const mimetype = allowedExt.test(file.mimetype);
  
  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files (JPEG, PNG, GIF, WebP) are allowed!'));
  }
};

// Single image upload
const uploadSingleImage = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024  // 5MB
  },
  fileFilter: imageFilter
});

// Multiple images upload
const uploadMultipleImages = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024,  // 5MB per file
    files: 10                    // Max 10 files
  },
  fileFilter: imageFilter
});

module.exports = {
  uploadSingleImage,
  uploadMultipleImages
};
```

**Upload Controller** (`controllers/uploadController.js`):

```javascript
const path = require('path');
const fs = require('fs');
const { promisify } = require('util');
const unlinkAsync = promisify(fs.unlink);

/**
 * Upload single image
 * @desc Upload single image file
 * @route POST /api/upload/image
 * @access Public
 */
exports.uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please upload an image file'
    });
  }
  
  // Build file URL
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${path.basename(req.file.path)}`;
  
  res.status(201).json({
    success: true,
    message: 'Image uploaded successfully',
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      url: fileUrl,
      path: req.file.path
    }
  });
};

/**
 * Upload multiple images
 * @desc Upload multiple image files
 * @route POST /api/upload/images
 * @access Public
 */
exports.uploadImages = (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Please upload at least one image'
    });
  }
  
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  
  const files = req.files.map(file => ({
    filename: file.filename,
    originalName: file.originalname,
    size: file.size,
    mimetype: file.mimetype,
    url: `${baseUrl}/uploads/${path.basename(file.path)}`,
    path: file.path
  }));
  
  res.status(201).json({
    success: true,
    message: `${req.files.length} images uploaded successfully`,
    data: {
      count: req.files.length,
      files: files
    }
  });
};

/**
 * Delete file
 * @desc Delete uploaded file by filename
 * @route DELETE /api/upload/:filename
 * @access Public
 */
exports.deleteFile = async (req, res) => {
  try {
    const { filename } = req.params;
    
    // Security: prevent directory traversal
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid filename'
      });
    }
    
    // Check in all possible upload directories
    const possiblePaths = [
      path.join(__dirname, '../uploads', filename),
      path.join(__dirname, '../uploads/posts', filename),
      path.join(__dirname, '../uploads/users', filename)
    ];
    
    let fileFound = false;
    
    for (const filePath of possiblePaths) {
      if (fs.existsSync(filePath)) {
        await unlinkAsync(filePath);
        fileFound = true;
        break;
      }
    }
    
    if (!fileFound) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }
    
    res.json({
      success: true,
      message: 'File deleted successfully',
      filename: filename
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting file',
      error: error.message
    });
  }
};
```

**Upload Routes** (`routes/uploadRoutes.js`):

```javascript
const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { uploadSingleImage, uploadMultipleImages } = require('../middleware/upload');

/**
 * @route   POST /api/upload/image
 * @desc    Upload single image
 * @access  Public
 */
router.post('/image', 
  uploadSingleImage.single('image'), 
  uploadController.uploadImage
);

/**
 * @route   POST /api/upload/images
 * @desc    Upload multiple images (max 10)
 * @access  Public
 */
router.post('/images', 
  uploadMultipleImages.array('images', 10), 
  uploadController.uploadImages
);

/**
 * @route   DELETE /api/upload/:filename
 * @desc    Delete uploaded file
 * @access  Public
 */
router.delete('/:filename', uploadController.deleteFile);

module.exports = router;
```

**Update Models**:

**User Model** (`models/User.js`):
```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: {
    type: String,
    default: null
  },
  bio: String
}, { timestamps: true });
```

**Post Model** (`models/Post.js`):
```javascript
const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  featuredImage: {
    type: String,
    default: null
  },
  gallery: [{
    type: String  // Array of image URLs
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  }
}, { timestamps: true });
```

**User Controller** (add avatar upload):

```javascript
const { uploadSingleImage } = require('../middleware/upload');
const User = require('../models/User');
const path = require('path');
const fs = require('fs');

/**
 * Upload user avatar
 * @desc Upload and update user avatar
 * @route POST /api/users/:id/avatar
 * @access Public
 */
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file'
      });
    }
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Delete old avatar if exists
    if (user.avatar) {
      const oldAvatarPath = path.join(__dirname, '..', user.avatar.replace(`${req.protocol}://${req.get('host')}/`, ''));
      if (fs.existsSync(oldAvatarPath)) {
        fs.unlinkSync(oldAvatarPath);
      }
    }
    
    // Update user with new avatar URL
    const avatarUrl = `${req.protocol}://${req.get('host')}/uploads/users/${req.file.filename}`;
    user.avatar = avatarUrl;
    await user.save();
    
    res.json({
      success: true,
      message: 'Avatar updated successfully',
      data: user
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading avatar',
      error: error.message
    });
  }
};
```

**User Routes** (add avatar route):

```javascript
const { uploadSingleImage } = require('../middleware/upload');

router.post('/:id/avatar', 
  uploadSingleImage.single('avatar'), 
  userController.uploadAvatar
);
```

**Post Controller** (add image upload):

```javascript
/**
 * Upload post featured image
 * @route POST /api/posts/:id/featured-image
 */
exports.uploadFeaturedImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file'
      });
    }
    
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    // Delete old featured image
    if (post.featuredImage) {
      const oldImagePath = path.join(__dirname, '..', post.featuredImage.replace(`${req.protocol}://${req.get('host')}/`, ''));
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    
    // Update post with new featured image
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/posts/${req.file.filename}`;
    post.featuredImage = imageUrl;
    await post.save();
    
    res.json({
      success: true,
      message: 'Featured image updated successfully',
      data: post
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading featured image',
      error: error.message
    });
  }
};

/**
 * Upload post gallery images
 * @route POST /api/posts/:id/gallery
 */
exports.uploadGallery = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image'
      });
    }
    
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      // Delete uploaded files
      req.files.forEach(file => fs.unlinkSync(file.path));
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }
    
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    
    // Add new images to gallery
    const newImages = req.files.map(file => 
      `${baseUrl}/uploads/posts/${file.filename}`
    );
    
    post.gallery = [...post.gallery, ...newImages];
    await post.save();
    
    res.json({
      success: true,
      message: `${req.files.length} images added to gallery`,
      data: {
        gallery: post.gallery,
        newImages: newImages
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading gallery images',
      error: error.message
    });
  }
};
```

**Post Routes** (add image routes):

```javascript
const { uploadSingleImage, uploadMultipleImages } = require('../middleware/upload');

router.post('/:id/featured-image', 
  uploadSingleImage.single('featuredImage'), 
  postController.uploadFeaturedImage
);

router.post('/:id/gallery', 
  uploadMultipleImages.array('gallery', 10), 
  postController.uploadGallery
);
```

**Update app.js**:

```javascript
const express = require('express');
const path = require('path');
const multer = require('multer');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/upload', uploadRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Multer error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // Multer-specific errors
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File size too large. Maximum size is 5MB'
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files. Maximum is 10 files'
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        message: 'Unexpected field name. Use "image" or "images"'
      });
    }
  }
  
  // Other errors
  res.status(400).json({
    success: false,
    message: err.message || 'Upload error'
  });
});

module.exports = app;
```

**Common Pitfalls to Avoid:**

- ❌ Not creating upload directories before starting server
- ❌ Not handling Multer errors properly
- ❌ Exposing full server file paths
- ❌ Not deleting old files when uploading new ones
- ❌ Not validating file types by BOTH extension and MIME type
- ❌ Not sanitizing filenames (allowing `../../../etc/passwd`)
- ❌ Not checking file existence before deletion
- ❌ Committing uploaded files to Git
- ❌ Not serving static files (images not accessible)

---

## 📤 Submission

1. Implement complete upload system
2. Test all endpoints with Postman or similar tool
3. Upload sample images and verify they're accessible
4. Test file deletion
5. Test user avatar upload
6. Test post featured image and gallery
7. Verify error handling (file too large, wrong type, etc.)
8. Submit your updated repository

---

## 🌟 Bonus Challenges (Optional)

1. **Image Resizing with Sharp**
   ```bash
   npm install sharp
   ```
   
   ```javascript
   const sharp = require('sharp');
   
   // Resize image after upload
   const resizeImage = async (filePath) => {
     const resizedPath = filePath.replace(/(\.\w+)$/, '-thumb$1');
     
     await sharp(filePath)
       .resize(300, 300, { fit: 'cover' })
       .toFile(resizedPath);
     
     return resizedPath;
   };
   ```

2. **AWS S3 Integration**
   ```bash
   npm install aws-sdk multer-s3
   ```
   
   Upload to S3 instead of local storage

3. **Image Optimization**
   ```javascript
   // Compress images automatically
   await sharp(req.file.path)
     .jpeg({ quality: 80 })
     .toFile(optimizedPath);
   ```

4. **File Type Detection**
   ```bash
   npm install file-type
   ```
   
   Verify file type by content, not just extension

---

## ✅ Testing Checklist

- [ ] Upload single image works
- [ ] Upload multiple images works
- [ ] Images are accessible via URL
- [ ] File size validation (reject > 5MB)
- [ ] File type validation (reject non-images)
- [ ] File deletion works
- [ ] User avatar upload works
- [ ] Old avatar deleted when uploading new one
- [ ] Post featured image upload works
- [ ] Post gallery upload works
- [ ] Multer errors handled properly
- [ ] Directory traversal prevented
- [ ] Unique filenames generated
- [ ] Upload directories created automatically
- [ ] Files not committed to Git

Your image upload system is complete when users can upload, view, and delete images!
