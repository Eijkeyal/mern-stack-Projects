export const validateMember = (req, res, next) => {
  const { name, email, membershipType } = req.body;
  if (!name || typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      message: "Name is required and must be a non-empty string.",
    });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    return res.status(400).json({
      message: "A valid email address is required.",
    });
  }
  if (
    membershipType !== undefined &&
    (typeof membershipType !== "string" || membershipType.trim() === "")
  ) {
    return res.status(400).json({
      message: "Mebership type must be a valid non-empty string if provided.",
    });
  }
  next();
};
