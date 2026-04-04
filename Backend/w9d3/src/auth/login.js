import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import asyncHandler from 'express-async-handler';
import AuthUser from '../models/AuthUser.js';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await AuthUser.findOne({ email });
 
  if (!user) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '5m' }
  );

  return res.status(200).json({
    success: true,
    token,
    data: {
      id: user._id,
      email: user.email
    }
  });
});