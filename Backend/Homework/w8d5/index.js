import express from 'express';
import router from './src/routes/index.js';
const app = express();

app.use('/uploads', express.static('uploads'));
app.use('/api', router);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});