export const notFound = (req, res, next) => {
  res.status(404).json({
    error: "Route not Found",
    message: `Cannot ${req.method} ${req.url}`,
    path: req.url,
  });
};
