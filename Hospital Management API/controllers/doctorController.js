import { readData, writeData, getNextId } from "../utils/fileutils.js";
export const getDoctors = async (req, res, next) => {
  try {
    const doctors = await readData("doctors.json");
    res.json({
      count: doctors.length,
      doctors: doctors,
    });
  } catch (error) {
    next(error);
  }
};
export const createDoctor = async (req, res, next) => {
  try {
    const doctors = await readData("doctors.json");
    const newDoctor = {
      id: getNextId(doctors),
      ...req.body,
      createdAt: new Date().toISOString(),
    };
    doctors.push(newDoctor);
    await writeData("doctors.json", doctors);
    res.status(201).json({
      message: "Doctor Added Successfuly",
      doctor: newDoctor,
    });
  } catch (error) {
    next(error);
  }
};
