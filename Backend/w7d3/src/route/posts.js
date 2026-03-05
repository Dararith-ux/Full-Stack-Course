import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get all posts' });
});

router.get('/:id', (req, res) => {
  res.json({ message: 'Get post', id: req.params.id });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'Create post' });
});

export default router;