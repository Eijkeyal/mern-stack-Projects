import { readData, writeData, getNextId } from "../utils/fileutils.js";
export const getAppointments = async (req, res, next) => {
  try {
    const appointments = await readData("appointments.json");
    res.json({
      count: appointments.length,
      appointments: appointments,
    });
  } catch (error) {
    next(error);
  }
};
export const bookAppointment = async (req, res, next) => {
  try {
    const appointments = await readData("appointments.json");
    const newAppointment = {
      id: getNextId(appointments),
      ...req.body,
      status: "scheduled",
      bookedAt: new Date().toISOString(),
    };
    appointments.push(newAppointment);
    await writeData("appointments.json", appointments);
    res.status(201).json({
      message: "Appointment booked Successfully",
    });
  } catch (error) {
    next(error);
  }
};
export const cancelAppointment = async (req, res, next) => {
  try {
    const appointments = await readData("appointments.json");
    const index = appointments.findIndex(
      (a) => a.id === parseInt(req.params.id),
    );

    appointments[index].status = "Cancelled";
    appointments[index].cancelledAt = new Date().toISOString();
    res.json({
      message: `Appointment ${req.params.id} cancelled successfully`,
      appointment: appointments[index],
    });
  } catch (error) {
    next(error);
  }
};
