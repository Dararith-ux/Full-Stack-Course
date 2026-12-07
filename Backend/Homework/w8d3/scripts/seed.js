import mongoose from 'mongoose';
import connectDB from '../src/config/database.js';
import Product from '../src/model/Product.js';

const categories = ['electronics', 'computers', 'books', 'kitchen', 'sports', 'garden'];
const names = ['Wireless headphones', 'Laptop', 'Cookbook', 'Kettle', 'Training mat', 'Planter'];
await connectDB();
try {
  await Product.init();
  const rows = Array.from({ length: 120 }, (_, i) => {
    const k = i % categories.length;
    const sku = 'W8D3-DEMO-' + (i + 1);
    const price = 10 + i * 7;
    const product = new Product({
      sku, name: names[k] + ' ' + (i + 1), description: 'Demo catalog item for ' + categories[k],
      category: categories[k], price, comparePrice: i % 3 ? price : price + 50,
      stock: i % 11, featured: i % 4 === 0, brand: i % 2 ? 'Acme' : 'Vista',
      tags: [categories[k], 'demo'], images: ['/images/' + sku + '.jpg']
    });
    return { updateOne: { filter: { sku }, update: { $setOnInsert: product.toObject({ virtuals: false }) }, upsert: true, timestamps: false } };
  });
  const now = new Date();
  for (const row of rows) Object.assign(row.updateOne.update.$setOnInsert, { createdAt: now, updatedAt: now });
  const result = await Product.bulkWrite(rows);
  console.log('Inserted ' + result.upsertedCount + ' demo products');
} finally {
  await mongoose.disconnect();
}
