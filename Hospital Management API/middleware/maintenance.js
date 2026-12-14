import { timeStamp } from "node:console";

let isMaintenanceMode = false;
export const maintenance = (req, res, next) => {
  if (!isMaintenanceMode) {
    return res.status(503).json({
      error: "Service Unavailable",
      message: "Hopital System Under Maintenance",
      timeStamp: new Date().toISOString(),
    });
  }
  next();
};
export const toggleMaintenance = () => {
  isMaintenanceMode = !isMaintenanceMode;
  return isMaintenanceMode;
};
