import { readData, findById } from "../utils/fileutils.js";
export const doctorExists = async (req, res, next) => {
  const id = req.params.id || req.body.doctorId;
  if (!id) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Doctor ID is required",
    });
  }
  const doctors = await readData("doctors.json");
  const doctor = findById(doctors, id);
  if (!doctor) {
    return res.status(400).json({
      error: "Not Found",
      message: `Doctor with ID ${id} not Found`,
    });
  }
  req.doctor = doctor;
  next();
};
