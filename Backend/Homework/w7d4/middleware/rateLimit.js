
const requestsByIp = new Map()

const createRateLimiter = ({ windowMs = 60_000, max = 10 } = {}) => {
    return (req, res, next) => {
        const now = Date.now()
        const ip = req.ip
        const cutoff = now - windowMs;

        const recentRequests = (requestsByIp.get(ip) ?? []).filter((timestamp) => timestamp > cutoff)

        if (recentRequests.length >= max) {
            const resetAt = recentRequests[0] + windowMs;
            const resetTime = new Date(resetAt).toISOString()

            return res.status(429).json({
                error: 'Rate limit exceeded',
                resetTime
            })
        }
        recentRequests.push(now)
        requestsByIp.set(ip, recentRequests)
        next()
    }
}
export default createRateLimiter;