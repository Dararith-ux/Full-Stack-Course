import mongoose from "mongoose";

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

export default mongoose.model('Product', productSchema);