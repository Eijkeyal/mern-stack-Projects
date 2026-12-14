import { timeStamp } from "node:console";

export const errorHandler = (req, res, next) => {
  console.log("Error:", errorHandler.message);
  console.log("Stack", errorHandler.stack);
  res.status(errorHandler.status || 500).json({
    error: err.message || "Internal Server Error",
    message: "Something went wrong on the server",
    timeStamp: new Date().toISOString(),
  });
};
