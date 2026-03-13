import mongoose from "mongoose";

const { Schema, model } = mongoose;

const bookSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "Title must be at least 3 characters long"],
      maxlength: [200, "Title must be less than 200 characters long"],
      trim: true,
    },
    author: {
      firstName: {
        type: String,
        required: [true, "First name is required"],
        minlength: [2, "First name must be at least 2 characters long"],
        maxlength: [50, "First name must be less than 50 characters long"],
        trim: true,
      },
      lastName: {
        type: String,
        required: [true, "Last name is required"],
        minlength: [2, "Last name must be at least 2 characters long"],
        maxlength: [50, "Last name must be less than 50 characters long"],
        trim: true,
      },
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      validate: {
        validator(v) {
          return /^(\d{10}|\d{13})$/.test(v.replace(/-/g, ""));
        },
        message: "Please enter a valid ISBN",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Fiction", "Non-Fiction", "Science", "History", "Biography"],
    },
    publishYear: {
      type: Number,
      required: [true, "Publish year is required"],
      min: [1000, "Publish year must be after 1000"],
      max: [new Date().getFullYear(), "Publish year cannot be in the future"],
    },
    pages: {
      type: Number,
      required: [true, "Number of pages is required"],
      min: [1, "A book must have at least 1 page"],
    },
    language: {
      type: String,
      required: [true, "Language is required"],
      default: "English",
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    rating: {
      average: {
        type: Number,
        min: [0, "Rating cannot be less than 0"],
        max: [5, "Rating cannot be more than 5"],
        default: 0,
      },
      count: {
        type: Number,
        default: 0,
        min: [0, "Rating count cannot be negative"],
      },
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true, getters: true },
    toObject: { virtuals: true, getters: true },
  }
);

const Book = model("Book", bookSchema);

export default Book;
