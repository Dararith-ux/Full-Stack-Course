class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
    }
}

const notFound = (req, res, next) => {
    next(new AppError(`Cannot find ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    console.error('Request error:', err.message);
    console.error(err.stack);

    if (process.env.NODE_ENV === 'development') {
        return res.status(statusCode).json({
            status: 'error',
            message: err.message,
            stack: err.stack
        });
    }

    if (err.isOperational) {
        return res.status(statusCode).json({
            status: 'error',
            message: err.message
        });
    }

    return res.status(500).json({
        status: 'error',
        message: 'Something went wrong'
    });
};

export { AppError, notFound, errorHandler };