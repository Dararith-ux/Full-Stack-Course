import express from 'express';
const publicRouter = express.Router()

publicRouter.get('/info', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Public API Information',
        version: '1.0.0',
        endpoints: {
            public: '/api/public/*',
            auth: '/api/auth/*',
            users: '/api/users/*',
            admin: '/api/admin/*'
        }
    })
})
export default publicRouter