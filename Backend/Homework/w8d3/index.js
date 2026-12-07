import express from 'express';
import connectDB from './src/config/database.js';
import router from './src/routes/route.js';
import Product from './src/model/Product.js';
import Review from './src/model/Review.js';

const app = express();
app.use(express.json());
app.use('/api', router);
app.get('/', (req, res) => res.send('Hello World!'));
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found' }));
app.use((err, req, res, next) => {
  const invalid = ['CastError', 'ValidationError'].includes(err.name);
  const status = err.code === 11000 ? 409 : invalid ? 400 : err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ success: false, error: status >= 500 ? 'Internal server error' : err.message });
});

await connectDB();
await Promise.all([Product.init(), Review.init()]);
const port = process.env.PORT || 3000;
const server = app.listen(port, () => console.log('Server listening on port ' + server.address().port));
