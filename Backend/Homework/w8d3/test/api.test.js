import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import Product from '../src/model/Product.js';

test('catalog, pagination, statistics and review lifecycle', { skip: !process.env.TEST_MONGODB_URI }, async t => {
  const uri = new URL(process.env.TEST_MONGODB_URI);
  uri.pathname = '/test_' + randomUUID().replaceAll('-', '');
  await mongoose.connect(uri.href);
  t.after(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });
  const env = { ...process.env, MONGODB_URI: uri.href, PORT: '0' };
  const seed = spawn(process.execPath, ['scripts/seed.js'], { env, stdio: 'inherit' });
  assert.equal((await once(seed, 'exit'))[0], 0);
  const server = spawn(process.execPath, ['index.js'], { env, stdio: ['ignore','pipe','inherit'] });
  t.after(() => server.kill());
  const port = await new Promise((resolve, reject) => {
    server.once('exit', code => reject(new Error('Server exited: ' + code)));
    server.stdout.on('data', chunk => {
      const match = chunk.toString().match(/listening on port (\d+)/);
      if (match) resolve(match[1]);
    });
  });
  async function request(path, method = 'GET', body, status = 200) {
    const response = await fetch('http://127.0.0.1:' + port + '/api/' + path, {
      method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
    });
    const json = await response.json();
    assert.equal(response.status, status, JSON.stringify(json));
    return json;
  }
  assert.equal((await request('products?page=2')).pagination.total, 120);
  const first = await request('products/cursor?limit=2');
  const next = await request('products/cursor?limit=2&cursor=' + first.pagination.nextCursor);
  assert.equal(new Set([...first.data, ...next.data].map(row => row._id)).size, 4);
  assert.equal((await request('products/search?q=wireless')).pagination.total, 20);
  const filtered = await request('products?search=laptop&category=computers&brand=Acme&minPrice=10&maxPrice=750&inStock=true&minRating=0&tags=demo&sort=-price,name&fields=name,price&page=2&limit=2');
  assert.equal(filtered.data.length, 2);
  assert.deepEqual(Object.keys(filtered.data[0]).sort(), ['name','price']);
  assert.ok(filtered.data[0].price >= filtered.data[1].price);
  assert.ok((await request('products/featured')).data.every(item => item.featured));
  const deals = (await request('products/sale?featured=true&sort=-discount')).data;
  assert.ok(deals.length && deals.every((p,i) => p.featured && p.onSale && (!i || deals[i-1].discount >= p.discount)));
  assert.equal((await request('products/stats/summary')).data.totalCategories, 6);
  assert.equal((await request('products/stats/by-category')).data.length, 6);
  const payload = { name: 'Test product', description: 'Integration test product', category: 'test', price: 12, sku: 'sample', images: ['a'] };
  const product = 'products/' + (await request('products','POST',payload,201)).data._id;
  await request('products','POST',payload,409);
  await request(product,'PUT',{price:-1},400);
  assert.equal((await request(product,'PUT',{price:8})).data.price, 8);
  const reviews = product + '/reviews';
  const review = { customerName:'Sam', customerEmail:'sam@example.com', title:'Good', comment:'Fits well', rating:4 };
  const single = 'reviews/' + (await request(reviews,'POST',review,201)).data._id;
  const other = 'reviews/' + (await request(reviews,'POST',{...review,rating:2},201)).data._id;
  assert.equal((await request(reviews + '?sort=-rating&limit=1')).data[0].rating, 4);
  assert.equal((await request(single)).data.title, 'Good');
  await request(single,'PUT',{rating:5});
  assert.equal((await request(product)).data.rating.average, 3.5);
  assert.equal((await request(product)).data.reviews.length, 2);
  assert.equal((await request('products/stats/top-rated')).data[0].sku, 'SAMPLE');
  await request(other,'DELETE');
  assert.equal((await request(product)).data.reviewCount, 1);
  await request(product,'DELETE');
  await request(single,'GET',undefined,404);
  await request('products/bad','GET',undefined,400);
  assert.ok((await Product.collection.indexes()).some(index => index.weights?.name && index.weights?.description));
});
