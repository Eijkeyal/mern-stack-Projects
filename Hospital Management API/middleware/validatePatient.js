export const validatePatient = (req, res, next) => {
  const { name, age, gender, phone, email, address } = req.body;
  const errors = [];
  if (!name) errors.push("Name is required");
  if (!age) {
    errors.push("Age is required");
  } else if (parseInt(age) <= 0) {
    errors.push("Age must be greater than 0");
  }
  if (!gender) errors.push("Gender is required");
  if (gender && !["Male", "Female", "Other"].includes(gender)) {
    errors.push("Gender must be Male, Female or Others");
  }
  if (!phone) errors.push("Phone Number is Required!.");
  if (phone && phone.length < 10) {
    errors.push("Phone Number must be at least 10 Digits.");
  }
  if (email && !email.includes("@")) {
    return res.status(400).json({
      error: "Validatin Failed",
      errors: errors,
    });
  }
  req.body.age = parseInt(age);
  next();
};
