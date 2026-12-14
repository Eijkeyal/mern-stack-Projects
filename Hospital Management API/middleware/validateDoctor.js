export const validateDoctor = (req, res, next) => {
  const { name, specialization, experience, availability, phone } = req.body;
  const errors = [];
  if (!name) errors.push("Name is required");
  if (!specialization) errors.push("Specializations is required");
  if (!experience) {
    errors.push("Experience is required.");
  } else if (parseInt(experience) < 0) {
    errors.push("Experiemce must be 0 or gretaer");
  }
  if (!availability) errors.push("Avialibility is required");
  if (
    availability &&
    !["Available", "Busy", "On Leave"].includes(availability)
  ) {
    errors.push("Avialibility must be Available, Busy, or On Leave");
  }
  if (!phone) errors.push("Phone is required");
  if (errors.length > 0) {
    return res.status(400).json({
      error: "Validation Failed",
      errors: errors,
    });
  }
  req.body.experience = parseInt(experience);
  next();
};
