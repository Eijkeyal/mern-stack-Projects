import express from "express";

const app = express();

app.use(express.json());

const users = [];

const loggerMiddleware = async (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log("Request Body:", req.body);
  next();
};
const requiredMiddleware = async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({
      message: "All fields Required",
    });
  }
  next();
};
const emailValidateMiddleware = async (req, res, next) => {
  const { email } = req.body;
  if (!email.includes("@") || !email.includes(".")) {
    return res.status(400).json({
      message: "Invalid Email Format",
    });
  }
  next();
};
const duplicateEmailMiddleware = async (req, res, next) => {
  const { email } = req.body;
  const existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    return res.status(409).json({
      message: "Users Already Exists!.",
    });
  }
  next();
};
/*
const registerMiddleware = async (req, res, next) => {
  const { email } = req.body;
  if (users) {
    return res.status(400).json({
      message: "Users already exists.",
    });
  }
  next();
};*/
//post route
app.post(
  "/register",
  loggerMiddleware,
  requiredMiddleware,
  emailValidateMiddleware,
  duplicateEmailMiddleware,
  (req, res, next) => {
    //check if already exists or not
    const { name, email, password } = req.body;
    users.push({ name, email, password });
    res
      .status(201)
      .json({ message: "users sucessfully created.", user: { name, email } });
  },
);
app.listen(3000, () => {
  console.log(`This server is running on localhost 3000 PORT`);
});
