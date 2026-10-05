import { authenticate, authorize, users } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { userSchema } from '../schema/userSchema.js'
import express from 'express'
const adminRouter = express.Router()


// Refactor: every route below this line requires a valid token and an admin role.
adminRouter.use(authenticate)
adminRouter.use(authorize('admin'))


adminRouter.get('/users', (req, res) => {
    return res.status(200).json({
        success: true,
        count: users.length,
        users: users.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role
        }))
    })
})


adminRouter.post('/users', validate(userSchema), (req, res) => {
    const newUser = {
        id: Date.now(),
        ...req.body,
        role: 'user',
        createdAt: new Date().toISOString()
    }
    users.push(newUser)
    res.status(201).json({
        success: true,
        message: 'Successfully register user',
        user: newUser
    })
})

adminRouter.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id)
    const userIndex = users.findIndex(u => u.id === userId)

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        })
    }

    // Refactor: splice changes the original users array; filter alone did not delete anything.
    const deletedUser = users.splice(userIndex, 1)[0]

    res.status(200).json({
        success: true,
        message: 'Successfully delete user',
        user: deletedUser
    })
})
export default adminRouter
