# Week 8 Day 3 - Homework Assignment

## Advanced E-Commerce API with Complete Query Features

---

## 📋 Problem

Build a **production-ready E-Commerce Product API** with comprehensive pagination, filtering, sorting, and search capabilities.

**Requirements:**

Your API must include:

1. **Project Setup**
   - Express.js server
   - MongoDB with proper indexes
   - Comprehensive error handling
   - API documentation

2. **Product Model** (`models/Product.js`)
   - name (required, indexed for search)
   - description (required)
   - price (required, min 0, indexed)
   - comparePrice (original price)
   - category (required, indexed)
   - subcategory
   - brand (indexed)
   - sku (unique, uppercase)
   - stock (default 0, min 0)
   - images (array, min 1)
   - specifications (Map of key-value pairs)
   - tags (array of strings)
   - status (enum: draft, active, out_of_stock, discontinued, indexed)
   - featured (boolean, indexed)
   - onSale (virtual: comparePrice > price)
   - discount (virtual: percentage off)
   - rating (average and count)
   - reviews count
   - Timestamps

3. **Review Model** (`models/Review.js`)
   - product (reference, required, indexed)
   - customer name (required)
   - customer email (required)
   - rating (1-5, required)
   - title (required)
   - comment (required)
   - helpful count (default 0)
   - verified purchase (boolean)
   - images (array)
   - Timestamps

4. **Indexes**
   - Single: category, price, status, featured, brand
   - Compound: { category: 1, price: 1 }, { status: 1, featured: -1 }
   - Text: { name: 'text', description: 'text' }

5. **API Endpoints**

   **Products**:
   - GET `/api/products` - List with all query features
   - GET `/api/products/cursor` - Cursor-based pagination
   - GET `/api/products/search` - Full-text search
   - GET `/api/products/featured` - Featured products only
   - GET `/api/products/sale` - Products on sale
   - GET `/api/products/:id` - Single product with reviews
   - POST `/api/products` - Create product
   - PUT `/api/products/:id` - Update product
   - DELETE `/api/products/:id` - Delete product
   
   **Reviews**:
   - POST `/api/products/:id/reviews` - Add review
   - GET `/api/products/:id/reviews` - Get product reviews (paginated)
   - GET `/api/reviews/:id` - Get single review
   - PUT `/api/reviews/:id` - Update review
   - DELETE `/api/reviews/:id` - Delete review
   
   **Statistics**:
   - GET `/api/products/stats/summary` - Total products, categories, avg price
   - GET `/api/products/stats/by-category` - Products per category
   - GET `/api/products/stats/top-rated` - Highest rated products

6. **Query Features**

   **Pagination**:
   - `page` - Page number (default: 1)
   - `limit` - Items per page (default: 20, max: 100)
   - Return: currentPage, totalPages, total, hasNextPage, hasPrevPage
   
   **Cursor Pagination**:
   - `cursor` - Last item's createdAt timestamp
   - `limit` - Items to fetch
   - Return: nextCursor, hasNextPage
   
   **Filtering**:
   - `category` - Filter by category
   - `brand` - Filter by brand
   - `status` - Filter by status (default: active)
   - `featured` - true/false
   - `onSale` - Products with discount
   - `inStock` - Stock > 0
   - `minPrice` - Minimum price
   - `maxPrice` - Maximum price
   - `minRating` - Minimum rating
   - `tags` - Comma-separated tags
   
   **Sorting**:
   - `sort` - Sort fields (comma-separated, prefix - for descending)
   - Examples: `-price`, `name`, `-rating.average,price`
   - Default: `-createdAt`
   
   **Search**:
   - `search` - Full-text search in name and description
   
   **Field Selection**:
   - `fields` - Comma-separated fields to include
   - Example: `name,price,category`

7. **Response Format**

   ```json
   {
     "success": true,
     "data": [...],
     "pagination": {
       "page": 2,
       "limit": 20,
       "total": 156,
       "totalPages": 8,
       "hasNextPage": true,
       "hasPrevPage": true
     },
     "filters": { "category": "electronics", "inStock": true }
   }
   ```

**Save as**: `ecommerce-api-advanced/` folder

---

## 🎯 End Result

Your API should handle all these queries:

```bash
# Paginated products
GET /api/products?page=2&limit=20
→ 200: Page 2 with 20 products

# Filtered by category and price range
GET /api/products?category=electronics&minPrice=100&maxPrice=500&inStock=true
→ 200: Electronics between $100-$500 in stock

# Sorted by price and rating
GET /api/products?sort=-price,rating.average&featured=true
→ 200: Featured products, expensive first, then by rating

# Search
GET /api/products/search?q=wireless+headphones
→ 200: Products matching search term

# Multiple filters + search + sort
GET /api/products?search=laptop&category=computers&minPrice=500&maxPrice=2000&inStock=true&sort=-rating.average&page=1&limit=10
→ 200: Filtered, searched, sorted laptops

# Cursor pagination
GET /api/products/cursor?limit=20
→ 200: First 20 products with nextCursor

GET /api/products/cursor?limit=20&cursor=2024-02-01T10:30:00.000Z
→ 200: Next 20 products after cursor

# Field selection
GET /api/products?fields=name,price,category,images&limit=50
→ 200: Only selected fields

# Featured products on sale
GET /api/products/sale?featured=true&sort=-discount
→ 200: Featured products on sale by discount %

# Product reviews (paginated)
GET /api/products/:id/reviews?page=1&limit=10&sort=-rating
→ 200: Product reviews, highest rated first

# Statistics
GET /api/products/stats/summary
→ 200: { totalProducts, totalCategories, avgPrice, avgRating }

GET /api/products/stats/top-rated?limit=10
→ 200: Top 10 highest-rated products
```

---

## 💡 Hints

### Project Structure

```
ecommerce-api-advanced/
├── models/
│   ├── Product.js
│   └── Review.js
├── routes/
│   ├── products.js
│   ├── reviews.js
│   └── stats.js
├── utils/
│   ├── QueryBuilder.js
│   └── pagination.js
├── config/
│   └── database.js
├── server.js
└── package.json
```

### models/Product.js

```javascript
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    minlength: 3,
    maxlength: 200,
    index: true
  },
  
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: 10
  },
  
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
    index: true
  },
  
  comparePrice: {
    type: Number,
    min: 0
  },
  
  category: {
    type: String,
    required: [true, 'Category is required'],
    lowercase: true,
    trim: true,
    index: true
  },
  
  subcategory: {
    type: String,
    lowercase: true
  },
  
  brand: {
    type: String,
    trim: true,
    index: true
  },
  
  sku: {
    type: String,
    required: [true, 'SKU is required'],
    unique: true,
    uppercase: true
  },
  
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  
  images: {
    type: [String],
    validate: {
      validator: function(arr) {
        return arr.length > 0;
      },
      message: 'At least one image is required'
    }
  },
  
  specifications: {
    type: Map,
    of: String
  },
  
  tags: {
    type: [String],
    lowercase: true
  },
  
  status: {
    type: String,
    enum: ['draft', 'active', 'out_of_stock', 'discontinued'],
    default: 'active',
    index: true
  },
  
  featured: {
    type: Boolean,
    default: false,
    index: true
  },
  
  rating: {
    average: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
productSchema.index({ category: 1, price: 1 });
productSchema.index({ status: 1, featured: -1 });
productSchema.index({ brand: 1, category: 1 });
productSchema.index({ 'rating.average': -1 });
productSchema.index({ createdAt: -1 });

// Text index for search
productSchema.index({ name: 'text', description: 'text' });

// Virtuals
productSchema.virtual('onSale').get(function() {
  return this.comparePrice && this.comparePrice > this.price;
});

productSchema.virtual('discount').get(function() {
  if (!this.comparePrice || this.comparePrice <= this.price) return 0;
  return Math.round(((this.comparePrice - this.price) / this.comparePrice) * 100);
});

productSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'product'
});

module.exports = mongoose.model('Product', productSchema);
```

### utils/QueryBuilder.js

```javascript
class QueryBuilder {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }
  
  // Filter by exact match and range operators
  filter() {
    const queryObj = { ...this.queryString };
    
    // Remove pagination, sort, search fields
    const excludedFields = ['page', 'limit', 'sort', 'fields', 'search', 'cursor'];
    excludedFields.forEach(field => delete queryObj[field]);
    
    // Handle special filters
    if (queryObj.inStock === 'true') {
      queryObj.stock = { $gt: 0 };
      delete queryObj.inStock;
    }
    
    if (queryObj.onSale === 'true') {
      // Products with comparePrice > price
      this.query = this.query.where('comparePrice').exists(true).gt('price');
      delete queryObj.onSale;
    }
    
    if (queryObj.minPrice || queryObj.maxPrice) {
      const priceQuery = {};
      if (queryObj.minPrice) priceQuery.$gte = Number(queryObj.minPrice);
      if (queryObj.maxPrice) priceQuery.$lte = Number(queryObj.maxPrice);
      queryObj.price = priceQuery;
      delete queryObj.minPrice;
      delete queryObj.maxPrice;
    }
    
    if (queryObj.minRating) {
      queryObj['rating.average'] = { $gte: Number(queryObj.minRating) };
      delete queryObj.minRating;
    }
    
    if (queryObj.tags) {
      queryObj.tags = { $in: queryObj.tags.split(',').map(t => t.trim()) };
    }
    
    // Boolean filters
    if (queryObj.featured !== undefined) {
      queryObj.featured = queryObj.featured === 'true';
    }
    
    this.query = this.query.find(queryObj);
    return this;
  }
  
  // Search
  search() {
    if (this.queryString.search) {
      this.query = this.query.find({
        $text: { $search: this.queryString.search }
      });
    }
    return this;
  }
  
  // Sort
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }
  
  // Field selection
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }
  
  // Pagination
  paginate() {
    const page = parseInt(this.queryString.page) || 1;
    const limit = Math.min(parseInt(this.queryString.limit) || 20, 100);
    const skip = (page - 1) * limit;
    
    this.query = this.query.skip(skip).limit(limit);
    
    this.page = page;
    this.limit = limit;
    
    return this;
  }
  
  // Execute query
  async execute() {
    return await this.query;
  }
}

module.exports = QueryBuilder;
```

### routes/products.js (Main Route)

```javascript
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const QueryBuilder = require('../utils/QueryBuilder');

// GET /api/products - Advanced query
router.get('/', async (req, res) => {
  try {
    // Build query
    const features = new QueryBuilder(Product.find(), req.query)
      .filter()
      .search()
      .sort()
      .limitFields()
      .paginate();
    
    // Execute query and count
    const [products, total] = await Promise.all([
      features.execute(),
      Product.countDocuments(Product.find().getFilter())
    ]);
    
    const totalPages = Math.ceil(total / features.limit);
    
    res.json({
      success: true,
      data: products,
      pagination: {
        page: features.page,
        limit: features.limit,
        total,
        totalPages,
        hasNextPage: features.page < totalPages,
        hasPrevPage: features.page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET /api/products/cursor - Cursor pagination
router.get('/cursor', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const cursor = req.query.cursor;
    
    const query = { status: 'active' };
    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }
    
    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .limit(limit + 1)
      .lean();
    
    const hasNextPage = products.length > limit;
    if (hasNextPage) {
      products.pop();
    }
    
    const nextCursor = hasNextPage 
      ? products[products.length - 1].createdAt.toISOString()
      : null;
    
    res.json({
      success: true,
      data: products,
      pagination: {
        nextCursor,
        hasNextPage,
        limit
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET /api/products/featured - Featured products
router.get('/featured', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    
    const products = await Product.find({ 
      featured: true, 
      status: 'active' 
    })
      .sort({ 'rating.average': -1 })
      .limit(limit)
      .lean();
    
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

// GET /api/products/sale - Products on sale
router.get('/sale', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    
    const products = await Product.find({
      status: 'active',
      comparePrice: { $exists: true }
    })
      .where('comparePrice').gt('price')
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    
    // Calculate discount for each
    products.forEach(p => {
      p.discount = Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100);
    });
    
    // Sort by discount if requested
    if (req.query.sort === '-discount') {
      products.sort((a, b) => b.discount - a.discount);
    }
    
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

module.exports = router;
```

### routes/stats.js

```javascript
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products/stats/summary
router.get('/summary', async (req, res) => {
  try {
    const [totalProducts, categories, avgStats] = await Promise.all([
      Product.countDocuments({ status: 'active' }),
      
      Product.distinct('category'),
      
      Product.aggregate([
        { $match: { status: 'active' } },
        {
          $group: {
            _id: null,
            avgPrice: { $avg: '$price' },
            avgRating: { $avg: '$rating.average' },
            totalStock: { $sum: '$stock' }
          }
        }
      ])
    ]);
    
    res.json({
      success: true,
      data: {
        totalProducts,
        totalCategories: categories.length,
        avgPrice: avgStats[0]?.avgPrice.toFixed(2) || 0,
        avgRating: avgStats[0]?.avgRating.toFixed(1) || 0,
        totalStock: avgStats[0]?.totalStock || 0
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET /api/products/stats/by-category
router.get('/by-category', async (req, res) => {
  try {
    const stats = await Product.aggregate([
      { $match: { status: 'active' } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          totalStock: { $sum: '$stock' }
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    res.json({
      success: true,
      data: stats.map(s => ({
        category: s._id,
        productCount: s.count,
        avgPrice: s.avgPrice.toFixed(2),
        totalStock: s.totalStock
      }))
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET /api/products/stats/top-rated
router.get('/top-rated', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    
    const products = await Product.find({ 
      status: 'active',
      'rating.count': { $gte: 5 }  // At least 5 reviews
    })
      .sort({ 'rating.average': -1, 'rating.count': -1 })
      .limit(limit)
      .select('name price rating category brand images')
      .lean();
    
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

module.exports = router;
```

---

## 📤 Submission

1. Complete folder structure with all files
2. Seed database with at least 100 products across 5+ categories
3. Test all query combinations
4. Add to repository: `modules/3-backend/codes/w8d5/ecommerce-api-advanced/`
5. Include README.md with:
   - Complete API documentation
   - Query parameter reference
   - Example requests
   - Performance notes

**Testing Checklist**:
- [ ] Pagination works (page, limit)
- [ ] Cursor pagination works
- [ ] All filters work (category, price range, stock, etc.)
- [ ] Sorting works (single and multi-field)
- [ ] Search works (text search)
- [ ] Field selection works
- [ ] Combined queries work (filter + sort + search + pagination)
- [ ] Statistics endpoints work
- [ ] Featured products endpoint
- [ ] Sale products endpoint
- [ ] Reviews pagination
- [ ] Indexes are created (check with `Product.collection.getIndexes()`)
- [ ] Performance is good (< 100ms for typical queries)

---

## 🌟 Bonus Challenges (Optional)

1. **Advanced Search**
   - Autocomplete API
   - Search suggestions
   - Search history

2. **Faceted Search**
   - Count products per category while filtering
   - Price range buckets
   - Brand filter with counts

3. **Caching**
   - Cache popular queries
   - Cache featured products
   - Invalidate cache on updates

4. **Analytics**
   - Track popular searches
   - View count tracking
   - Click-through rate

---

**Good luck! 🚀**
