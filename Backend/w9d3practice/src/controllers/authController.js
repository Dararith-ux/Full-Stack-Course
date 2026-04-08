import User from '../models/Users.js';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

// TODO: implement generateAccessToken(id) helper
const generateAccessToken = (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '15m'})
}
// TODO: implement generateRefreshToken(id) helper
const generateRefreshToken = (id)=>{
    return jwt.sign({id}, process.env.JWT_REFRESH_SECRET, {expiresIn: '7d'})
}

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  // TODO: destructure name, email, password from req.body
  const {username, email, password} = req.body;
  // TODO: check for existing user → throw ApiError.conflict(...)
  const existingUser = await User.findOne({email});
  if(existingUser){
    throw new Error('User with this email already exists');
  }

  // TODO: create user
  const user = await User.create({username, email, password});
  // TODO: generate both tokens
  const accessToken = generateAccessToken(user._id);
const refreshToken = generateRefreshToken(user._id);
  // TODO: save refreshToken to user and set cookie
  user.refreshToken = refreshToken;
  await user.save();
  res.status(201).cookie('refreshToken', refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  // TODO: respond with 201, accessToken, and safe user fields
  return res.status(201).json({
    accessToken,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  });
});

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  // TODO: find user by email (select +password +refreshToken)
  const {email, password} = req.body;
  const user = await User.findOne({email}).select('+password +refreshToken');
  if(!user){
    throw new Error('Invalid credentials');
  }
  // TODO: verify password → throw ApiError.unauthorized(...) on failure
  const isMatch = await user.comparePassword(password);
  if(!isMatch){
    throw new Error('Invalid credentials');
  }
  // TODO: generate both tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);
  // TODO: save refreshToken and set cookie
  user.refreshToken = refreshToken;
  await user.save();
  res.status(200).cookie('refreshToken', refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
  // TODO: respond with accessToken and safe user fields
  return res.status(200).json({
    accessToken,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  });
});
// POST /api/auth/refresh
export const refresh = asyncHandler(async (req, res) => {
  // TODO: read token from req.cookies.refreshToken
  const {refreshToken} = req.cookies;
  if(!refreshToken){
    throw new Error('No refresh token provided');
  }
  // TODO: verify against JWT_REFRESH_SECRET
  let payload;
  try {
    payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (err) {
    throw new Error('Invalid refresh token');
  }
  // TODO: find user and confirm stored token matches (reuse detection)
  const user = await User.findById(payload.id).select('+refreshToken');
  if(!user || user.refreshToken !== refreshToken){
    throw new Error('Invalid refresh token');
  }
  // TODO: issue and return new accessToken
  const accessToken = generateAccessToken(user._id);
  return res.status(200).json({accessToken}); 
});

// POST /api/auth/logout
export const logout = asyncHandler(async (req, res) => {
  // TODO: clear refreshToken from DB and clear the cookie
  const {refreshToken} = req.cookies;
  if(refreshToken){
    const user = await User.findOne({refreshToken}).select('+refreshToken');
    if(user){
      user.refreshToken = null;
      await user.save();
    }
  }
  res.clearCookie('refreshToken', {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
  // TODO: respond with success message
  return res.status(200).json({message: 'Logged out successfully'});
});

// GET /api/auth/me  (used with protect middleware)
export const getMe = asyncHandler(async (req, res) => {
  // TODO: return req.user
  return res.status(200).json(req.user);
});