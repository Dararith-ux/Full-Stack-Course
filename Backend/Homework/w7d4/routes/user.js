import express from 'express'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { userSchema } from '../schema/userSchema.js'

const userRouter = express.Router()



userRouter.get('/profile', authenticate, (req, res) =>{
    res.status(200).json({
        success: true, 
        message: 'Successfully get user profile',
        user: {
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    })
})

userRouter.post('/', validate(userSchema), (req, res) => {
    // Refactor: this route is for public self-registration at POST /api/users.
    const newUser = {
        id: Date.now(),
        ...req.body,
        role: 'user',
        createdAt: new Date().toISOString()
    }
    res.status(201).json({
        success: true,
        message: 'Successfully register user',
        user: newUser
    })
})

export default userRouter
