const validate = (schema) => {
    return (req, res, next) => {
        const errors = []
        for (const field in schema) {
            const rules = schema[field]
            const value = req.body[field]

            if (rules.required && !value) {
                errors.push(`${field} is required. `)
                continue;
            }

            if (!rules.required && !value) {
                continue
            }

            if (rules.type === 'string' && typeof (value) !== 'string') {
                errors.push(`${field} must be string. `)
            }
            if (rules.type === 'number' && typeof (value) !== 'number') {
                errors.push(`${field} must be number. `)
            }
            if (rules.type === 'email') {
                if (typeof (value) !== 'string') {
                    errors.push(`${field} must be a valid email. `)
                    continue;
                }
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if(!emailRegex.test(value)) {
                    errors.push(`${field} must be a valid email. `)
                }
            }

            if (rules.minLength && (value.length < rules.minLength)) {
                errors.push(`${field} must be at least ${rules.minLength} characters`)
            }
            if (rules.maxLength && (value.length > rules.maxLength)) {
                errors.push(`${field} must be at most ${rules.maxLength} characters`)
            }

            if (rules.min !== undefined && value < rules.min) {
                errors.push(`${field} must be at least ${rules.min}`);
            }

            if (rules.max !== undefined && value > rules.max) {
                errors.push(`${field} must be at most ${rules.max}`);
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({
                error: 'Failed Validation',
                detail: errors
            })
        }
        next();
    }
}

export { validate }