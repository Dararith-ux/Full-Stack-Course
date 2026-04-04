import UserModel from "../models/Users.js";
import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
// get all users
export const getAllUsers = asyncHandler(async (req, res) => {
    const query = {}

    const sortBy = req.query.sort
        ? req.query.sort.split(' ').join(' ')
        : 'createdAt'

    console.log(sortBy)

    const minAge = parseInt(req.query.minAge)
    const maxAge = parseInt(req.query.maxAge)

    if (minAge || maxAge) {
        query.age = {}
        if (minAge) query.age.$gte = Number(minAge)
        if (maxAge) query.age.$lte = Number(maxAge)
    }

    console.log(query)

    const limit = parseInt(req.query.limit) || 10
    const page = parseInt(req.query.page) || 1
    const skip = (page - 1) * limit

    const total = await UserModel.countDocuments(query)

    const users = await UserModel.find(query)
        .sort(sortBy)
        .limit(limit)
        .skip(skip)

    res.json({
        success: true,
        data: users,
        meta: {
            currentPage: page,
            totalItems: total,
            totalPages: Math.ceil(total / limit),
            itemsPerPage: limit,
            hasNextPage: page < Math.ceil(total / limit),
            hasPrevPage: page > 1
        }
    })
})

// get a single user
export const getUserById = asyncHandler(async (req, res) => {
    const user = await UserModel.findById(req.params.id)
    return res.json(user)
})

// create User 



export const createUser = asyncHandler(async (req, res) => {
    const { firstName, lastName, dateOfBirth, username, age, password } = req.body
    const salt = 12
    const hashPassword = await bcrypt.hash(password, salt)
    const user = new UserModel({
        firstName, lastName, dateOfBirth, username, age, password: hashPassword
    })
    await user.save()
    res.status(201).json({
        success: true,
        data: user,
        message: "user saved to database"
    })
})

// update User
export const updateUserById = asyncHandler(async (req, res) => {
    const user = await UserModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidator: true }
    );
    if (user) {
        res.status(201).json({
            success: true,
            data: user,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "User not found",
        });
    }
}
)
// delete user
export const deleteUserById = asyncHandler(async (req, res) => {
    const user = await UserModel.findByIdAndDelete(req.params.id);
    if (user) {
        res.status(201).json({
            success: true,
            data: user,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "User not found",
        });
    }
})