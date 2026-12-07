import mongoose from 'mongoose';
import Product from '../model/Product.js';
import Review from '../model/Review.js';
import { bodyFields, check, fieldMap, pageOptions, pagination, productFilters } from '../utils/QueryBuilder.js';

const writable = 'name description price comparePrice category subcategory brand sku stock images specifications tags status featured'.split(' ');
const sale = { $gt: [{ $ifNull: ['$comparePrice', 0] }, '$price'] };
const computed = { $set: {
  onSale: sale,
  discount: { $cond: [sale, { $floor: { $add: [0.5, { $multiply: [100, { $divide: [{ $subtract: ['$comparePrice', '$price'] }, '$comparePrice'] }] }] } }, 0] }
} };

export function listProducts(mode) {
  return async (req, res) => {
    const query = { ...req.query };
    if (mode === 'search') {
      query.search = query.q ?? query.search;
      check(query.search, 'Provide a search term using q or search');
    }
    if (mode === 'featured') query.featured = 'true';
    if (mode === 'sale') query.onSale = 'true';
    const { match, filters } = productFilters(query);
    const { page, limit } = pageOptions(query);
    const cursorMode = mode === 'cursor';
    if (cursorMode && query.cursor !== undefined) {
      check(typeof query.cursor === 'string', 'Invalid cursor');
      const parts = query.cursor.split('~');
      const date = new Date(parts[0]);
      check(parts.length <= 2 && Number.isFinite(date.getTime()), 'Invalid cursor');
      if (parts.length === 2) {
        check(mongoose.isObjectIdOrHexString(parts[1]), 'Invalid cursor ID');
        match.$or = [{ createdAt: { $lt: date } }, { createdAt: date, _id: { $lt: new mongoose.Types.ObjectId(parts[1]) } }];
      } else match.createdAt = { $lt: date };
    }
    const sort = fieldMap(cursorMode ? '-createdAt' : query.sort ?? '-createdAt', Product, true);
    sort._id ??= -1;
    const pipeline = [{ $match: match }];
    if ('discount' in sort || 'onSale' in sort) pipeline.push(computed);
    pipeline.push({ $sort: sort });
    if (!cursorMode) pipeline.push({ $skip: (page - 1) * limit });
    pipeline.push({ $limit: limit + Number(cursorMode) });
    if (!pipeline.includes(computed)) pipeline.push(computed);
    if (cursorMode) pipeline.push({ $set: { cursorDate: '$createdAt', cursorId: '$_id' } });
    if (query.fields !== undefined) {
      const project = { _id: 0, ...fieldMap(query.fields, Product) };
      if (cursorMode) Object.assign(project, { cursorDate: 1, cursorId: 1 });
      pipeline.push({ $project: project });
    } else pipeline.push({ $unset: '__v' });
    const [data, total] = await Promise.all([Product.aggregate(pipeline), cursorMode ? null : Product.countDocuments(match)]);
    let paging;
    if (cursorMode) {
      const hasNextPage = data.length > limit;
      if (hasNextPage) data.pop();
      const last = data.at(-1);
      const nextCursor = hasNextPage ? last.cursorDate.toISOString() + '~' + last.cursorId : null;
      for (const row of data) { delete row.cursorDate; delete row.cursorId; }
      paging = { limit, hasNextPage, nextCursor };
    } else paging = pagination(page, limit, total);
    res.json({ success: true, data, filters, pagination: paging });
  };
}

export async function getProductById(req, res) {
  const data = await Product.findById(req.params.id).populate('reviews');
  check(data, 'Product not found', 404);
  res.json({ success: true, data });
}

export async function createProduct(req, res) {
  const data = await Product.create(bodyFields(req.body, writable));
  res.status(201).json({ success: true, data });
}

export async function updateProduct(req, res) {
  const data = await Product.findByIdAndUpdate(req.params.id, { $set: bodyFields(req.body, writable) }, { returnDocument: 'after', runValidators: true });
  check(data, 'Product not found', 404);
  res.json({ success: true, data });
}

export async function deleteProduct(req, res) {
  await mongoose.connection.transaction(async session => {
    const data = await Product.findByIdAndDelete(req.params.id, { session });
    check(data, 'Product not found', 404);
    await Review.deleteMany({ product: data._id }, { session });
  });
  res.json({ success: true, data: null });
}

export async function summary(req, res) {
  const [row] = await Product.aggregate([{ $match: { status: 'active' } }, { $group: {
    _id: null, totalProducts: { $sum: 1 }, categories: { $addToSet: '$category' },
    avgPrice: { $avg: '$price' }, avgRating: { $avg: '$rating.average' }, totalStock: { $sum: '$stock' }
  } }, { $project: { _id: 0, totalProducts: 1, totalCategories: { $size: '$categories' }, avgPrice: 1, avgRating: 1, totalStock: 1 } }]);
  res.json({ success: true, data: row ?? { totalProducts: 0, totalCategories: 0, avgPrice: 0, avgRating: 0, totalStock: 0 } });
}

export async function byCategory(req, res) {
  const data = await Product.aggregate([{ $match: { status: 'active' } }, { $group: {
    _id: '$category', productCount: { $sum: 1 }, avgPrice: { $avg: '$price' }, totalStock: { $sum: '$stock' }
  } }, { $sort: { productCount: -1, _id: 1 } }, { $project: { _id: 0, category: '$_id', productCount: 1, avgPrice: 1, totalStock: 1 } }]);
  res.json({ success: true, data });
}

export async function topRated(req, res) {
  const { limit } = pageOptions({ limit: req.query.limit ?? 10 });
  const data = await Product.find({ status: 'active', 'rating.count': { $gt: 0 } })
    .sort({ 'rating.average': -1, 'rating.count': -1, _id: 1 }).limit(limit);
  res.json({ success: true, data });
}
