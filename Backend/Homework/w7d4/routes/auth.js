import express from 'express'

import { users } from '../middleware/auth.js'

const authRouter = express.Router()

authRouter.post('/login', (req, res) => {
    const { email, password } = req.body ?? {}
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }
    const user = users.find((u) => u.email === email)


    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'No user with this email. Register?'
        });
    }
    if (password !== process.env.COURSE_LOGIN_PASSWORD) {
        return res.status(404).json({
            success: false,
            message: 'Incorrect Password'
        });
    }
    res.status(200).json({
        success: true,
        token: user.token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
})
export default authRouter;