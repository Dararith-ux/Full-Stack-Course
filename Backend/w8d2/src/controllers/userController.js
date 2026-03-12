
export const getAllUsers = (req, res)=>{
    res.json({message: "Get all users"})
}

export const getUserById = (req, res)=>{
    const userId = req.params.id;
    res.json({message: `Get user with ID: ${userId}`})
}
export const createUser = (req, res)=>{
    const userData = req.body;
    res.status(201).json({message: "Create user", data: userData})
}
export const updateUser = (req, res)=>{
    const userId = req.params.id;
    res.json({message: `Update user with ID: ${userId}`})
}
export const deleteUser = (req, res)=>{
    const userId = req.params.id;
    res.status(204).send();
}