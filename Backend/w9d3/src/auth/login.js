import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import asyncHandler from 'express-async-handler';
import AuthUser from '../models/AuthUser.js';

const generateToken = (userId, payload, secret, expiresIn) => {
  return jwt.sign({ sub: userId.toString(), ...payload }, secret, { expiresIn });
};

const generateRefreshToken = (userId, secret, expiresIn) => {
  return jwt.sign({ sub: userId.toString() }, secret, { expiresIn });
};

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    });
  }

  const user = await AuthUser.findOne({ email: normalizedEmail }).select('+password');

  if (!user) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user._id, { email: user.email }, process.env.JWT_SECRET, '15m');
  const refreshToken = generateRefreshToken(user._id, process.env.JWT_REFRESH_SECRET, '7d');

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 14 * 24 * 60 * 60 * 1000 // 14 days
  });



  return res.status(200).json({
    success: true,
    token,
    data:{
      email: user.email,
      id: user._id,
    }
  });
})

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No refresh token provided',
    });
  }

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await AuthUser.findById(decoded.sub).select('+refreshToken');

  if (!user || user.refreshToken !== token) {
    return res.status(401).json({
      success: false,
      message: 'Invalid refresh token',
    });
  }

  const accessToken = generateToken(
    user._id,
    { email: user.email },
    process.env.JWT_SECRET,
    '15m'
  );

  return res.json({
    success: true,
    token: accessToken,
  });
});
