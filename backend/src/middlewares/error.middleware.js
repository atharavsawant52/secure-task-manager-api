const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map(val => val.message);
    error = {
      statusCode: 400,
      message: "Validation Error",
      details: message,
    };
  }

  if (err.code === 11000) {
    const message = "Duplicate field value entered";
    error = {
      statusCode: 400,
      message,
    };
  }

  if (err.name === "CastError") {
    const message = "Resource not found";
    error = {
      statusCode: 404,
      message,
    };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Server Error",
    ...(error.details && { details: error.details }),
  });
};

module.exports = errorHandler;
