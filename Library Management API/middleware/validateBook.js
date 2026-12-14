//using middleware
export const validateBook = (req, res, next) => {
  const { title, author, available } = req.body;
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      message: "Title is required and must be a non-empty string.",
    });
  }

  if (!author || typeof author !== "string" || author.trim() === "") {
    return res.status(400).json({
      message: "Author is required and must be a non-empty string.",
    });
  }
  if (available !== undefined && typeof available !== "boolean") {
    return res.status(400).json({
      message: "Available must be a boolean value (true or false).",
    });
  }
  next();
};
