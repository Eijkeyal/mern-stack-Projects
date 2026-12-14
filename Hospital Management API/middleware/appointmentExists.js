import { readData, findById } from "../utils/fileutils.js";
export const appointmentExists = async (req, res, next) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Appointment ID is required",
    });
  }
  const appointments = await readData("appointments.json");
  const appointment = findById(appointments, id);
  if (!appointment) {
    return res.status(404).json({
      error: "Not Found",
      message: `Appointment with id ${id} not Found`,
    });
  }
  req.appointment = appointment;
  next();
};
