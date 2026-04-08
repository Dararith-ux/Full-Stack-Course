import jwt from 'jsonwebtoken';
import User from '../models/Users.js';
import asyncHandler from 'express-async-handler';

const protect = asyncHandler(async (req, res, next) => {
  // TODO: check Authorization header starts with 'Bearer '
    const authHeader = req.headers.authorization;
  // TODO: extract token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];
  // TODO: verify token → decoded
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  // TODO: find user by decoded.sub
  const user = await User.findById(decoded.id).select('+password');
  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  // TODO: attach user to req.user and call next()
  req.user = user;
  next();
});

export default protect;