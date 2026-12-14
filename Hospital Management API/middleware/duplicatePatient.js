import { readData } from "../utils/fileutils.js";
export const duplicatePatient = async (req, resizeBy, next) => {
  const { phone, email } = req.body;
  const patients = await readData("patients.json");
  const phoneExists = patients.some((p) => p.phone === phone);
  if (phoneExists) {
    return resizeBy.status(409).json({
      error: "Duplicate Entry",
      message: "Patient with this phone number is already exists",
    });
  }
  if (email) {
    const emailExists = patients.some((p) => p.email === email);
    if (emailExists) {
      return resizeBy.status(409).json({
        error: "Duploicate Entry",
        message: "Patient with this email is already registered",
      });
    }
  }
  next();
};
