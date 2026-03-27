import express from 'express';
import connectDB from './src/configs/database.js';
import apiRouter from './src/routes/index.js';
import { notFoundHandler, errorHandler } from './src/middlewares/errorMiddleware.js';
import multer from 'multer';
import path from 'path';

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload route
app.post('/upload', upload.single('file'), (req, res) => {
  console.log(req.file);
  console.log(req.body);

  res.json({
    message: 'File uploaded successfully',
    file: req.file
  });
});

app.post('/upload-multiple', upload.array('files', 3), (req, res) => {
  console.log(req.files);
  console.log(req.body);

  res.json({
    message: 'Files uploaded successfully',
    files: req.files
  });
});

// Routes
app.use('/api', apiRouter);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});