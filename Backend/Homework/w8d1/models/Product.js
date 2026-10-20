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
      minLength: 5,
      maxLength: 20,
    },
    slug: {
        type: String,
        trim: true,
        unique: true,
    },
    description: {
      type: String,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      validate: integerValidator,
    },
    comparePrice: {
      type: Number,
      min: 0,
      validate: integerValidator,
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
    
  },
  { timestamps: true },
  {
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
    optimisticConcurrency: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;