import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    index: true
  },
  customerName: { type: String, required: true, trim: true },
  customerEmail: { type: String, required: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String, required: true, trim: true },
  comment: { type: String, required: true, trim: true },
  helpfulCount: { type: Number, default: 0, min: 0 },
  verifiedPurchase: { type: Boolean, default: false },
  images: [String]
}, { timestamps: true });

export default mongoose.model('Review', reviewSchema);
