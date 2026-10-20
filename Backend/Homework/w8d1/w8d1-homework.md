# Week 8 Day 1 - Homework Assignment

## E-Commerce Product Management with Mongoose

---

## 📋 Problem

Build an **E-Commerce Product Management System** using Mongoose with comprehensive schemas, validation, and methods. Create products, categories, and reviews with proper data modeling.

**Requirements:**

Your system must include:

1. **Project Setup**
   - Express.js server
   - Mongoose connection
   - Proper folder structure (`models/`, `routes/`, `server.js`)

2. **Category Model** (`models/Category.js`)
   - Name (required, unique, 3-50 characters)
   - Slug (auto-generated from name)
   - Description (max 500 characters)
   - Icon/image URL
   - Is active status
   - Timestamps

3. **Product Model** (`models/Product.js`)
   - Name (required, 5-200 characters)
   - Slug (auto-generated, unique)
   - Description (required, 10-2000 characters)
   - Price (required, min 0, stored in cents)
   - Compare price (original price before discount)
   - Category reference (ObjectId)
   - SKU (stock keeping unit, unique)
   - Stock quantity (min 0)
   - Images array (min 1 image required)
   - Tags array (1-10 tags)
   - Specifications (key-value pairs)
   - Status (enum: draft, active, out_of_stock, discontinued)
   - Featured flag
   - Rating (average and count)
   - Virtual: discount percentage
   - Virtual: in stock boolean
   - Instance method: reduce stock
   - Static method: find by category
   - Pre-save: auto-generate slug, calculate discount

4. **Review Model** (`models/Review.js`)
   - Product reference (ObjectId, required)
   - Customer name (required)
   - Customer email (required, valid email)
   - Rating (required, 1-5)
   - Title (5-100 characters)
   - Comment (10-1000 characters)
   - Helpful count (default 0)
   - Verified purchase flag
   - Timestamps
   - Static method: calculate product average rating

5. **API Endpoints**
   - POST `/api/categories` - Create category
   - GET `/api/categories` - List categories
   - POST `/api/products` - Create product
   - GET `/api/products` - List products with filters
   - GET `/api/products/:id` - Get single product
   - PUT `/api/products/:id` - Update product
   - POST `/api/products/:id/reviews` - Add review
   - GET `/api/products/:id/reviews` - Get product reviews

**Save as**: `ecommerce-mongoose/` folder

---

## 🎯 End Result

Your API should handle:

```bash
# Create category
POST /api/categories
{
  "name": "Electronics",
  "description": "Electronic devices and gadgets"
}
→ 201: { "success": true, "data": { ... } }

# Create product
POST /api/products
{
  "name": "Wireless Headphones",
  "description": "Premium noise-canceling wireless headphones",
  "price": 199.99,
  "comparePrice": 299.99,
  "category": "category_id",
  "sku": "WH-001",
  "stock": 50,
  "images": ["url1", "url2"],
  "tags": ["audio", "wireless", "premium"]
}
→ 201: Product with auto-generated slug, discount percentage

# Get products
GET /api/products?category=electronics&inStock=true
→ 200: List of products

# Add review
POST /api/products/:id/reviews
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "rating": 5,
  "title": "Great product!",
  "comment": "Best headphones I've ever owned"
}
→ 201: Review created, product rating updated
```

---

## 💡 Hints

### Getting Started

**Project Structure:**
```
ecommerce-mongoose/
├── models/
│   ├── Category.js
│   ├── Product.js
│   └── Review.js
├── routes/
│   ├── categoryRoutes.js
│   ├── productRoutes.js
│   └── reviewRoutes.js
├── config/
│   └── database.js
├── .env
├── server.js
└── package.json
```

**Setup Commands:**
```bash
mkdir ecommerce-mongoose && cd ecommerce-mongoose
npm init -y
npm install express mongoose dotenv
touch .env
```

**.env file:**
```
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=3000
```

---

### Building the Models

#### Category Model Strategy

<details>
<summary>🔍 Think: What makes a good category structure?</summary>

**Key considerations:**
- Categories should have unique names
- Users remember categories by name, but URLs should use slugs
- Active/inactive status allows soft deletion

**Schema structure to think about:**
```javascript
const categorySchema = new mongoose.Schema({
  name: {
    type: ???,
    required: ???,
    unique: true,  // Why unique? Prevents duplicate categories
    // What other validations? (trim, min/maxlength)
  },
  
  slug: {
    // Should be auto-generated from name
    // Think: lowercase, replace spaces with hyphens
  },
  
  // What other fields from requirements?
}, { 
  // Should we track when it was created/updated?
  timestamps: ???
});

// Pre-save hook to generate slug
categorySchema.pre('save', function(next) {
  if (this.isModified('name') && !this.slug) {
    // TODO: Generate slug from name
    // Hint: name.toLowerCase().replace(/\s+/g, '-')
  }
  next();
});
```
</details>

---

#### Product Model Strategy

<details>
<summary>🔍 Think: How to structure product pricing?</summary>

**Price Storage Pattern:**
Store prices in **cents** to avoid floating-point errors!

```javascript
price: {
  type: Number,
  required: true,
  min: 0,
  get: v => (v / 100).toFixed(2),  // Return in dollars
  set: v => Math.round(v * 100)     // Store in cents
}
```

**Why?**
- JavaScript: 0.1 + 0.2 = 0.30000000000000004 ❌
- Integers: 10 + 20 = 30 ✅
</details>

<details>
<summary>🔍 Think: How to calculate discount percentage?</summary>

**Virtual property approach:**
```javascript
productSchema.virtual('discountPercentage').get(function() {
  // If no comparePrice, return 0
  // If comparePrice <= price, return 0
  // Otherwise: ((comparePrice - price) / comparePrice) * 100
  // Round to whole number
});

// Don't forget to enable virtuals!
productSchema.set('toJSON', { virtuals: true, getters: true });
```
</details>

<details>
<summary>🔍 Think: How to auto-generate slug?</summary>

**Pre-save middleware:**
```javascript
productSchema.pre('save', function(next) {
  // Only generate if name changed and no slug exists
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')  // Remove special chars
      .replace(/\s+/g, '-');          // Replace spaces with hyphens
  }
  next();
});
```
</details>

<details>
<summary>🔍 Think: Instance method vs Static method?</summary>

**Instance method** (called on a document):
```javascript
// Used on one product: product.reduceStock(5)
productSchema.methods.reduceStock = async function(quantity) {
  // Check: is there enough stock?
  if (this.stock < quantity) {
    throw new Error('Insufficient stock');
  }
  
  // Reduce stock
  this.stock -= quantity;
  
  // Update status if needed
  if (this.stock === 0) {
    this.status = 'out_of_stock';
  }
  
  // Save and return
  return this.save();
};
```

**Static method** (called on the Model):
```javascript
// Used on Product: Product.findByCategory(categoryId)
productSchema.statics.findByCategory = function(categoryId) {
  return this.find({ 
    category: categoryId, 
    status: 'active' 
  });
};
```
</details>

<details>
<summary>🔍 Complete Product Model Structure Checklist</summary>

**Required fields:**
- [ ] name (string, 5-200 chars, required)
- [ ] slug (string, unique, auto-generated)
- [ ] description (string, 10-2000 chars, required)
- [ ] price (number, min 0, use getters/setters)
- [ ] comparePrice (number, optional)
- [ ] category (ObjectId ref to Category)
- [ ] sku (string, unique, uppercase)
- [ ] stock (number, min 0, default 0)
- [ ] images (array of strings, min 1)
- [ ] tags (array of strings, 1-10)
- [ ] specifications (Map of string)
- [ ] status (enum, default 'draft')
- [ ] featured (boolean, default false)
- [ ] rating (object with average and count)

**Methods:**
- [ ] Virtual: discountPercentage
- [ ] Virtual: inStock
- [ ] Instance: reduceStock(quantity)
- [ ] Static: findByCategory(categoryId)
- [ ] Pre-save: auto-generate slug
</details>

---

#### Review Model Strategy

<details>
<summary>🔍 Think: How to update product rating when review is added?</summary>

**Mongoose Aggregation Pattern:**
```javascript
reviewSchema.statics.calculateAverageRating = async function(productId) {
  // Use aggregation to calculate average
  const result = await this.aggregate([
    { $match: { product: productId } },
    {
      $group: {
        _id: '$product',
        averageRating: { $avg: '$rating' },
        ratingCount: { $sum: 1 }
      }
    }
  ]);
  
  // Update the product with new rating
  if (result.length > 0) {
    await mongoose.model('Product').findByIdAndUpdate(productId, {
      'rating.average': Math.round(result[0].averageRating * 10) / 10,
      'rating.count': result[0].ratingCount
    });
  }
};

// Post-save hook: automatically calculate after saving
reviewSchema.post('save', function() {
  this.constructor.calculateAverageRating(this.product);
});
```
</details>

---

### Building the Routes

#### Database Connection First

<details>
<summary>🔍 Setup: config/database.js</summary>

```javascript
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
```
</details>

---

#### Route Pattern

<details>
<summary>🔍 Think: Standard CRUD route structure</summary>

```javascript
import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// CREATE - POST /api/products
router.post('/', async (req, res) => {
  try {
    // Create new product from request body
    // Save to database
    // Return 201 with data
  } catch (error) {
    // Return 400 with error message
  }
});

// READ ALL - GET /api/products
router.get('/', async (req, res) => {
  try {
    // Build query object from req.query
    // Find products matching query
    // Populate category reference
    // Return results
  } catch (error) {
    // Return 500 with error
  }
});

// READ ONE - GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    // Find by ID
    // Check if exists (return 404 if not)
    // Populate category
    // Return product
  } catch (error) {
    // Handle error
  }
});

// UPDATE - PUT /api/products/:id
router.put('/:id', async (req, res) => {
  try {
    // findByIdAndUpdate with options
    // Check if exists
    // Return updated product
  } catch (error) {
    // Handle error
  }
});

// DELETE - DELETE /api/products/:id  
router.delete('/:id', async (req, res) => {
  try {
    // Find and delete
    // Check if exists
    // Return success message
  } catch (error) {
    // Handle error
  }
});

export default router;
```
</details>

<details>
<summary>🔍 Think: How to handle query filters?</summary>

```javascript
router.get('/', async (req, res) => {
  try {
    const query = {};
    
    // Filter by category?
    if (req.query.category) {
      query.category = req.query.category;
    }
    
    // Only show in-stock?
    if (req.query.inStock === 'true') {
      query.stock = { $gt: 0 };
    }
    
    // Filter by status?
    if (req.query.status) {
      query.status = req.query.status;
    }
    
    // Execute query with population
    const products = await Product
      .find(query)
      .populate('category');
    
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
```
</details>

<details>
<summary>🔍 Think: How to add reviews to products?</summary>

```javascript
// In productRoutes.js

// POST /api/products/:id/reviews
router.post('/:id/reviews', async (req, res) => {
  try {
    // Step 1: Check if product exists
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }
    
    // Step 2: Create review
    const review = new Review({
      product: req.params.id,
      ...req.body
    });
    
    // Step 3: Save (post-save hook will update product rating)
    await review.save();
    
    // Step 4: Return success
    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// GET /api/products/:id/reviews
router.get('/:id/reviews', async (req, res) => {
  try {
    // Find all reviews for this product
    // Sort by most recent first
    // Return array
  } catch (error) {
    // Handle error
  }
});
```
</details>

---

### Server Setup

<details>
<summary>🔍 Think: What order should initialization happen?</summary>

```javascript
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import categoryRoutes from './routes/categoryRoutes.js';
import productRoutes from './routes/productRoutes.js';

// 1. Load environment variables FIRST
dotenv.config();

const app = express();

// 2. Connect to database
connectDB();

// 3. Add middleware
app.use(express.json());

// 4. Mount routes
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);

// 5. Error handling middleware (LAST)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Server error'
  });
});

// 6. Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```
</details>

---

### Testing Strategy

<details>
<summary>🔍 Think: Logical testing order</summary>

**Test in this order:**

1. **Database connection** → Server starts without errors?

2. **Create Category**
   ```
   POST /api/categories
   { "name": "Electronics", "description": "..." }
   → Check: slug auto-generated?
   ```

3. **Create Product**
   ```
   POST /api/products
   { "name": "Laptop", "price": 999.99, "category": "category_id", ... }
   → Check: price stored in cents?
   → Check: slug generated?
   → Check: discount calculated if comparePrice exists?
   ```

4. **Get Products**
   ```
   GET /api/products
   → Get all products
   
   GET /api/products?category=electronics&inStock=true
   → Test filters
   ```

5. **Add Review**
   ```
   POST /api/products/:id/reviews
   { "rating": 5, ... }
   → Check: product rating updated?
   ```

6. **Test Edge Cases**
   - Create product with invalid data → Should return validation errors
   - Reduce stock beyond available → Should throw error
   - Add review with rating > 5 → Should fail validation
</details>

---

### Common Pitfalls to Avoid

**❌ Don't:**
- Forget to call `next()` in middleware
- Store prices as floats (use integers/cents)
- Skip validation on updates (`runValidators: true`)
- Hardcode connection strings (use .env)
- Forget to populate references
- Skip error handling in async routes

**✅ Do:**
- Use try-catch in all async routes
- Enable `toJSON: { virtuals: true }` to see virtuals
- Check if document exists before updating/deleting
- Return appropriate status codes (201, 404, 400, 500)
- Test edge cases and validation

---

## 📤 Submission

1. Complete folder structure with all models and routes
2. Test all endpoints with sample data
3. Add to repository: `modules/3-backend/codes/w8d2/ecommerce-mongoose/`
4. Include README with setup instructions

**Testing Checklist**:
- [ ] All models validate correctly
- [ ] Slug auto-generation works
- [ ] Virtual properties return correct values
- [ ] Instance methods work
- [ ] Static methods work
- [ ] Review posting updates product rating
- [ ] Stock reduction validation works
- [ ] All API endpoints functional

---

## 🌟 Bonus Challenges (Optional)

1. **Inventory Management**
   - Add `restockAlert` threshold
   - Instance method to check if restock needed
   - Low stock notification

2. **Advanced Validation**
   - Compare price must be higher than price
   - Custom validator for SKU format
   - Prevent duplicate reviews from same email

3. **Additional Features**
   - Wishlist model
   - Product variants (size, color)
   - Bulk price updates

4. **Query Helpers**
   - Find featured products
   - Find products on sale (discounted)
   - Find top rated products

---

**Good luck! 🚀**
