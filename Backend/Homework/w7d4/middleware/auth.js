import { loadEnvFile } from "node:process"

try {
    loadEnvFile(new URL("../.env", import.meta.url))
} catch (error) {
    if (error.code !== "ENOENT") throw error
}

let users = [
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', token: process.env.ADMIN_TOKEN },
    { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user', token: process.env.USER_TOKEN },
    { id: 3, name: 'Moderator', email: 'mod@example.com', role: 'moderator', token: process.env.MODERATOR_TOKEN }
];

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
    }

    const token = authHeader.split(' ')[1]
    const user = users.find((u) => token && u.token === token)


    if (!user) {
        return res.status(401).json({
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
            return res.status(403).json({
                success: false,
                message: "Not authorized",
                required: roles,
                current: req.user.role
            })
        }
        next()
    }

}





export { authenticate, authorize, users }
