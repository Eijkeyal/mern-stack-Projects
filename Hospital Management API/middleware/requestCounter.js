let requestCount = 0;
export const requestCounter = (req, res, next) => {
  requestCount++;
  console.log(`Request #${requestCount}`);
  req.requestNumber = requestCount;
  next();
};
export const getRequestCount = () => requestCount;
