export const logger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl || req.url;
    const origin = req.get("origin") || "No Origin";
    const statusCode = res.statusCode;
    const duration = Date.now - start;
    console.log(
      `[${timestamp}] ${method} ${url} | Status: ${statusCode} | Origin: ${origin} | ${duration}ms`,
    );
  });
  next();
};
