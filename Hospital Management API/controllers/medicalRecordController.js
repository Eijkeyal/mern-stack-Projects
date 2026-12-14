import {
  readData,
  writeData,
  getNextId,
  findById,
} from "../utils/fileutils.js";
export const getRecords = async (req, res, next) => {
  try {
    const records = await readData("medicalRecords.json");
    res.json({
      count: records.length,
      records: records,
    });
  } catch (error) {
    next(error);
  }
};
export const getRecordByPatient = async (req, res, next) => {
  try {
    const records = await readData("medicalRecords.json");
    const patientRecords = records.filter(
      (r) => r.patientId === parseInt(req.params.patientId),
    );
    res.json({
      patientId: req.params.patientId,
      count: patientRecords.length,
      records: patientRecords,
    });
  } catch (error) {
    next(error);
  }
};
export const addRecord = async (req, res, next) => {
  try {
    const records = await readData("medicalRecords.json");
    const newRecord = {
      id: getNextId(records),
      ...req.body,
      patientId: parseInt(req.body.patientId),
      date: new Date().toISOString(),
    };
    records.push(newRecord);
    await writeData("medicalRecords.json", records);
    res.status(201).json({
      message: "Medical Record added Successfully",
      record: newRecord,
    });
  } catch (error) {
    next(error);
  }
};
