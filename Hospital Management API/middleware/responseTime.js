export const responseTime = (req, res, next) => {
  const start = Date.now();
  const originalSend = res.send;
  res.send = function (data) {
    const duration = Date.now() - start;
    console.log(`Completed in ${duration}ms`);
    return originalSend.call(this, data);
  };
  next();
};
