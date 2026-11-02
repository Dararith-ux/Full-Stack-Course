import userModel from '../models/User.js';

async function createUser(req, res) {
  try {
    const newUser = new userModel(req.body);
    await newUser.save();

    res.status(201).json({
        message: 'User created successfully',
        data: newUser
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


async function getAllUser (req, res) {
  try {
    const users = await userModel.find();
    if (!users || users.length === 0) {
      return res.status(200).json({ message: 'User not found', data: [] });
    }
    res.status(201).json({
        message: 'Users retrieved successfully',
        count: users.length,
        data: users
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({
        message: 'User retrieved successfully',
        data: user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}



async function updateUser(req, res) {
  try {
    const updatedUser = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({
        message: 'User updated successfully',
        data: updatedUser
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deleteUser(req, res) {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({
        message: 'User deleted successfully',
        data: deletedUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export { createUser, getAllUser, getUserById, updateUser, deleteUser };

