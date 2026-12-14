export const requestTime = (req, res, next) => {
  req.requestTime = new Date();

  console.log(`Request at: ${req.requestTime.toLocaleTimeString()}`);

  next();
};
