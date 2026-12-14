export const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`\n[${timestamp}]${req.method}${req.url}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log(`Body:`, req.body);
  }
  if (req.params && Object.keys(req.params).length > 0) {
    console.log(`Params:`, req.params);
  }
  next();
};
