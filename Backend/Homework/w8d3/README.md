# Week 8 e-commerce API

Install dependencies with `npm install`. Set `MONGODB_URI` in the environment or in a local `.env` file to a MongoDB replica set or Atlas cluster. Review writes and product deletion use transactions so review counts, average ratings, and related documents stay consistent. Start the API with `npm start`. The default port is 3000 and can be overridden with `PORT`.

Run `npm run seed` to insert 120 sample products across six categories. The seed matches products by SKU and preserves existing matches. To run the HTTP integration test, set `TEST_MONGODB_URI` to a test replica set and run `npm test`. The suite creates and drops its own randomly named database.

## Endpoints

All paths below are relative to `/api`. Successful responses include `success` and `data`. Creation returns 201. Updates and deletions return 200. Errors include `success: false` and an `error` message. Invalid input returns 400, missing resources return 404, and duplicate SKUs return 409.

| Method | Path | Action |
| --- | --- | --- |
| GET | /products | Filter, search, sort and paginate the catalog |
| GET | /products/cursor | Browse newest first using nextCursor |
| GET | /products/search | Search by q or search |
| GET | /products/featured | List featured products |
| GET | /products/sale | List products whose comparePrice exceeds price |
| GET | /products/:id | Retrieve a product with its reviews |
| POST | /products | Create a product |
| PUT | /products/:id | Update supplied product fields |
| DELETE | /products/:id | Delete the product and its reviews |
| POST | /products/:id/reviews | Add a review and update the rating |
| GET | /products/:id/reviews | List reviews with page, limit and sort |
| GET, PUT, DELETE | /reviews/:id | Read, update or delete a review |
| GET | /products/stats/summary | Active product count, distinct categories, mean price and rating, total stock |
| GET | /products/stats/by-category | Active product counts, mean prices and stock by category |
| GET | /products/stats/top-rated | Active reviewed products by average rating, then review count (default limit 10) |

Product creation requires name, description, price, category, sku and at least one image. Optional fields include comparePrice, subcategory, brand, stock, specifications, tags, status and featured. Review creation requires customerName, customerEmail, rating (1–5), title and comment. Optional fields include helpfulCount, verifiedPurchase and images. Send JSON with Content-Type application/json.

## Query parameters

| Parameters | Behavior |
| --- | --- |
| page, limit | Page starts at 1. Default size 20, maximum 100. Pagination includes total matches, total pages and previous/next flags. |
| cursor | Accepts a createdAt timestamp or the returned nextCursor. The returned token includes an ID to break timestamp ties. |
| category, brand, status | Exact matches. Status defaults to active. Other values are draft, out_of_stock and discontinued. |
| featured, onSale, inStock | Accept true or false. In-stock products have stock greater than zero. |
| minPrice, maxPrice, minRating | Inclusive numeric bounds. |
| tags | Comma-separated tags, matching any listed value. |
| search | MongoDB full-text search on name and description. |
| sort | Comma-separated fields. Prefix a field with a minus for descending order. Default is -createdAt. Cursor order is fixed. |
| fields | Comma-separated fields to return. Include _id explicitly when selecting fields if needed. |

## Examples

```sh
curl 'http://localhost:3000/api/products?category=computers&search=laptop&inStock=true&minPrice=100&sort=-rating.average,price&page=1&limit=10'
curl 'http://localhost:3000/api/products/sale?featured=true&sort=-discount&fields=name,price,discount'
curl 'http://localhost:3000/api/products/cursor?limit=5'
curl -X POST http://localhost:3000/api/products -H 'Content-Type: application/json' -d '{"name":"Desk lamp","description":"Adjustable reading light","category":"lighting","sku":"lamp-1","price":25,"images":["lamp.jpg"]}'
```

## Performance

The server waits for model indexes before accepting requests. Category and price share a compound index, as do status and featured. Text search uses the name and description text index. Sorting by computed discount requires MongoDB to calculate discounts for matching products before slicing the page. Deep page offsets and counts can become expensive on larger catalogs. Cursor pagination avoids the offset and count. Latency depends on deployment, filters and dataset size.
