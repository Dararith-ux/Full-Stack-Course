import express from 'express';
const usersRouter = express.Router();

// All routes start with /api/users

// GET /api/users
usersRouter.get('/', (req, res) => {
  res.json({ message: 'Get all users' });
});

// GET /api/users/:id
usersRouter.get('/:id', (req, res) => {
  res.json({ message: 'Get user', id: req.params.id });
});

// POST /api/users
usersRouter.post('/', (req, res) => {
  res.status(201).json({ message: 'Create user', data: req.body });
});

// PUT /api/users/:id
usersRouter.put('/:id', (req, res) => {
  res.json({ message: 'Update user', id: req.params.id });
});

// DELETE /api/users/:id
usersRouter.delete('/:id', (req, res) => {
  res.status(204).send();
});

export default usersRouter;