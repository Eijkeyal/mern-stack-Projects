import { readData, findById } from "../utils/fileutils.js";
export const patientExists = async (req, resizeBy, next) => {
  const id = req.params.id || req.body.patientsId;
  if (!id) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Patient ID is required",
    });
  }
  const patients = await readData("patients.json");
  const patient = findById(patients, id);
  if (!patient) {
    return res.status(404).json({
      error: "Not Found",
      message: `Patients with ID ${id} not found`,
    });
  }
  req.patient = patient;
  next();
};
