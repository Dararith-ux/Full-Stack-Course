// models/Product.js
import mongoose from "mongoose";

const integerValidator = {
  validator: Number.isSafeInteger,
  message: "{PATH} must be a safe integer",
};

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 200,
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
    price: {
      type: Number,
      required: true,
      min: 0,
      validate: integerValidator,
    },
    comparePrice: {
      type: Number,
      min: 0,
      validate: [
        integerValidator,
        {
          validator: function (value) {
            return value == null || value >= this.price;
          },
          message: "comparePrice must be greater than or equal to price",
        },
      ],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    stockQuantity: {
      type: Number,
      min: 0,
      default: 0,
      validate: integerValidator,
    },
    images: {
      type: [{ type: String, required: true, trim: true }],
      validate: {
        validator: (images) => images.length >= 1,
        message: "At least one image is required",
      },
    },
    tags: {
      type: [{ type: String, required: true, trim: true, lowercase: true }],
      validate: {
        validator: (tags) => tags.length >= 1 && tags.length <= 10,
        message: "Provide between 1 and 10 tags",
      },
    },
    specifications: {
      type: Map,
      of: String,
      default: () => ({}),
    },
    status: {
      type: String,
      enum: ["draft", "active", "out_of_stock", "discontinued"],
      default: "draft",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    rating: {
      average: {
        type: Number,
        min: 0,
        max: 5,
        default: 0,
      },
      count: {
        type: Number,
        min: 0,
        default: 0,
        validate: integerValidator,
      },
    },
    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
  }
);

productSchema.virtual("discountPercentage").get(function () {
  if (!this.comparePrice || this.comparePrice <= this.price) return 0;
  return Math.round(
    ((this.comparePrice - this.price) / this.comparePrice) * 100
  );
});

productSchema.virtual("inStock").get(function () {
  return this.stockQuantity > 0;
});

// Instance method: reduce this product's stock
productSchema.methods.reduceStock = async function (quantity = 1) {
  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be a positive whole number");
  }

  if (quantity > this.stockQuantity) {
    throw new Error("Insufficient stock");
  }

  this.stockQuantity -= quantity;

  if (this.stockQuantity === 0 && this.status === "active") {
    this.status = "out_of_stock";
  }

  return this.save();
};

// Static method: find products belonging to a category
productSchema.statics.findByCategory = function (categoryId) {
  return this.find({ category: categoryId });
};

// Pre-save hook: generate the slug and calculate the discount
productSchema.pre("save", function () {
  if (this.isModified("name") || !this.slug) {
    const baseSlug = this.name
      .normalize("NFKD")
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "");

    // The document ID allows products to share the same name.
    this.slug = `${baseSlug || "product"}-${this._id.toString()}`;
  }

  this.discountAmount = Math.max(
    0,
    (this.comparePrice ?? this.price) - this.price
  );
});


export default mongoose.model("Product", productSchema);