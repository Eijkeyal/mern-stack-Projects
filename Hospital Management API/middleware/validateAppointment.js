export const validateAppointment = (req, res, next) => {
  const { patientId, doctorId, date, time, reason } = req.body;
  const errors = [];
  if (!patientId) errors.push("Patient Id is required");
  if (!doctorId) errors.push("Doctor Id is required");
  if (!date) errors.push("Date is required");
  if (date && !isValdidateDate(date)) {
    errors.push("Invalid Date Format use(YYYY-MM-DD)");
  }
  if (!time) errors.push("Time is required");
  if (!reason) errors.push("Reason is required");
  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation Failed",
      errors: errors,
    });
  }
  next();
};
const isValdidateDate = (dateString) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};
