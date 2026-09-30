import { authenticate, authorize, users } from '../middleware/auth.js'

import express from 'express'
const adminRouter = express.Router()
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

export default adminRouter
