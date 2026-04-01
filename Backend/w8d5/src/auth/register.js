import bcrypt from 'bcryptjs';
import asyncHandler from 'express-async-handler';
import AuthUser from '../models/AuthUser.js';


export const register = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await AuthUser.findOne({ email: normalizedEmail });

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'User already exists'
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await AuthUser.create({
        email: normalizedEmail,
        password: hashedPassword
    });
    return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user: {
            id: newUser._id,
            email: newUser.email
        }
    });
});
