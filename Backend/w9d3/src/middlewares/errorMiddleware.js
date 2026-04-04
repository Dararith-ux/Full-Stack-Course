const getStatusCode = (error, currentStatusCode = 500) => {
  if (Number.isInteger(error?.statusCode) && error.statusCode >= 400) {
    return error.statusCode;
  }

  if (Number.isInteger(error?.status) && error.status >= 400) {
    return error.status;
  }

  if (error?.name === 'CastError') {
    return 400;
  }

  if (error?.name === 'ValidationError') {
    return 400;
  }

  if (error?.code === 11000) {
    return 409;
  }

  if (currentStatusCode >= 400) {
    return currentStatusCode;
  }

  return 500;
};

export const notFoundHandler = (req, res, next) => {
  const error = new Error('Route not found: ' + req.originalUrl);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (error, req, res, next) => {
  const statusCode = getStatusCode(error, res.statusCode);

  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload',
    });
  }

  return res.status(statusCode).json({
    success: false,
    message: error?.message || 'Internal Server Error',
  });
};
