const VALID_API_KEY = "hospital-api-key-2026";
export const apiKey = (req, res, next) => {
  const apiKey = req.query.apiKey || req.headers["x-api-key"];
  if (!apiKey) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "API key is required",
    });
  }
  if (apiKey != VALID_API_KEY) {
    return res.status(401).json({
      error: "unauthorized",
      message: "Invalid Api key",
    });
  }
  next();
};
