import mongoose from 'mongoose';
import Review from '../model/Review.js';
import Product from '../model/Product.js';
import { bodyFields, check, fieldMap, pageOptions, pagination } from '../utils/QueryBuilder.js';

const writable = 'customerName customerEmail rating title comment helpfulCount verifiedPurchase images'.split(' ');

export async function listReviews(req, res) {
  check(await Product.exists({ _id: req.params.id }), 'Product not found', 404);
  const { page, limit } = pageOptions(req.query);
  const filter = { product: req.params.id };
  const sort = fieldMap(req.query.sort ?? '-createdAt', Review, true);
  sort._id ??= -1;
  const [data, total] = await Promise.all([
    Review.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    Review.countDocuments(filter)
  ]);
  res.json({ success: true, data, pagination: pagination(page, limit, total) });
}

export async function getReview(req, res) {
  const data = await Review.findById(req.params.id);
  check(data, 'Review not found', 404);
  res.json({ success: true, data });
}

export async function writeReview(req, res) {
  const creating = req.method === 'POST';
  const deleting = req.method === 'DELETE';
  const body = deleting ? null : bodyFields(req.body, writable);
  const data = await mongoose.connection.transaction(async session => {
    const review = creating ? new Review({ ...body, product: req.params.id }) : await Review.findById(req.params.id).session(session);
    check(review, 'Review not found', 404);
    if (deleting) await review.deleteOne({ session });
    else {
      review.set(body);
      await review.save({ session });
    }
    const [stats] = await Review.aggregate([{ $match: { product: review.product } }, {
      $group: { _id: null, average: { $avg: '$rating' }, count: { $sum: 1 } }
    }]).session(session);
    const count = stats?.count ?? 0;
    const result = await Product.updateOne({ _id: review.product }, {
      $set: { rating: { average: stats?.average ?? 0, count }, reviewCount: count },
      $inc: { __v: 1 }
    }, { session });
    check(result.matchedCount, 'Product not found', 404);
    return deleting ? null : review;
  });
  res.status(creating ? 201 : 200).json({ success: true, data });
}
