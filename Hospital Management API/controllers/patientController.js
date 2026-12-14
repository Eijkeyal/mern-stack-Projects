import {
  readData,
  writeData,
  getNextId,
  findById,
} from "../utils/fileutils.js";
export const getPatients = async (req, res, next) => {
  try {
    const patients = await readData("patients.json");
    res.json({
      count: patients.length,
      patients: patients,
    });
  } catch (error) {
    next(error);
  }
};
export const getPatientById = async (req, res, next) => {
  try {
    res.json({
      patient: req.patient,
    });
  } catch (error) {
    next(error);
  }
};

export const createPatient = async (res, req, next) => {
  try {
    const patients = await readData("patients.json");
    const newPatient = {
      id: getNextId(patients),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    patients.push(newPatient);
    await writeData("patients.json", patients);
    res.status(201).json({
      messgae: "Patient Created Successfully",
      patient: newPatient,
    });
  } catch (error) {
    next(error);
  }
};
export const updatePatient = async (req, res, next) => {
  try {
    const patients = await readData("patients.json");
    const index = patients.findIndex((p) => p.id === parseInt(req.params.id));
    const updatePatient = {
      ...patients[index],
      ...req.body,
      id: patients[index.id],
      updatedAt: new Date().toISOString(),
    };
    patients[index] = updatedPatient;
    await writeData("patients.json", patients);
    res.json({
      message: "Patients updated Successfully",
      patient: updatePatient,
    });
  } catch (error) {
    next(error);
  }
};
export const deletePatient = async (req, res, next) => {
  try {
    const patients = await readData("patients.json");
    const filtered = patients.filter((p) => p.id !== parseInt(req.params.id));
    await writeData("patients.json", filtered);
    res.json({
      message: `Patient ${req.params.id} deleted sucessfully`,
    });
  } catch (error) {
    next(error);
  }
};
