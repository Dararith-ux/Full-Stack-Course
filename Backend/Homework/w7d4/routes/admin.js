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

adminRouter.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id)
    const userIndex = users.findIndex(u => u.id === userId)

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        })
    }
    if (userId === req.user.id) {
        return res.status(400).json({
            success: false,
            message: 'Cannot delete your own account'
        });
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
