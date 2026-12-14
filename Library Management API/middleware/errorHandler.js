export const notFoundHandler = (req, res, next) => {
  const error = new Error(`Route not Found ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};
export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || err.status || 500;
  const message = err.message || "Internal Server Error";
  if (status === 500) {
    console.log("Server Error", err);
  }
  res.status(status).json({
    error: message,
    status: status,
  });
};
