// User model import gareko (MongoDB operations ko lagi)
const User = require("../models/user");

// Password hash garna built in methods
const bcrypt = require("bcryptjs");

// JWT token generate garxa
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Email ra password compulsory check
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Email lai lowercase ma convert gareko duplicate avoid garna
    const emailInLowerCase = email.toLowerCase();

    // Database ma user pahilai xa ki xaina check
    const existingUser = await User.findOne({
      email: emailInLowerCase,
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Password lai hash garera matra database ma save garne
    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      email: emailInLowerCase,
      password: hashedPassword,
    });

    return res.status(201).json({ message: "User registered successfully" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Email ra password validate gareko
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const emailInLowerCase = email.toLowerCase();

    // Database bata user khojeko
    const existingUser = await User.findOne({
      email: emailInLowerCase,
    });

    if (!existingUser) {
      return res.status(400).json({ message: "User not found" });
    }

    // User le haleko password ra database ko hash compare gareko
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Successful login paxi JWT token generate gareko
    const token = jwt.sign(
      {
        email: existingUser.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { register, login };
