const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {

  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method,
  });

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });

};

module.exports = errorHandler;