import User from "../models/Users.js";

export const createUser = async (req, res) => {
    const user = new User(req.body);
    const createdUser = await user.save();
    if(createdUser){
        res.status(201).json({
            success: true,
            data: createdUser,
        })
    }else{
        res.status(400).json({
            success: false,
            message: "Failed to create user"
        });
    }
}

// get all users
export const getAllUsers = async (req, res) => {
    const users = await User.find({});
    if(users){
        res.status(200).json({
            success: true,
            data: users,
        });
    }else{
        res.status(404).json({
            success: false,
            message: "Users not found"
        });
    }
}

// get a single user
export const getUserById = async (req, res) => {
    const user = await User.findById(req.params.id)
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

// update User

export const updateUserById = async (req, res) => {
    const user = await User.findByIdAndUpdate(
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

// delete user
export const deleteUserById = async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);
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