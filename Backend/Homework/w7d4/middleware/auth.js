const users = [
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', token: 'admin-token-456' },
    { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user', token: 'user-token-123' },
    { id: 3, name: 'Moderator', email: 'mod@example.com', role: 'moderator', token: 'mod-token-789' }
];

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
    }

    const token = authHeader.split('')[1]
    const user = users.find((u) => u.token === token)


    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found or Invalid token"
        })
    }
    req.user = user
    next()
}


const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Not authenticate"
            })
        }
        if (!roles.includes(req.user.role)) {
            return res.status(401).json({
                success: false,
                message: "Not authorized",
                required: roles,
                current: req.user.role
            })
        }
        next()
    }

}





export default { authenticate, authorize, users }