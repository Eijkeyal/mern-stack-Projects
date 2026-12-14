const users = require("../data/users.js");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    //taking users credentials from body
    const email = req.body.email;
    const password = req.body.password;
    //checking email and password is empty or not
    if (!email || !password) {
      return res
        .status(400)
        .json({ Message: "Email and password is required" });
    }
    //converting uppercase into lowercase
    const emailLowerCase = email.toLowerCase();

    const existUser = users.find((user) => user.email === emailLowerCase);
    //checking user existence
    if (existUser) {
      return res.status(400).json({ Message: "User already exist" });
    }
    //password hashing
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      email: emailLowerCase,
      password: hashedPassword,
    };
    users.push(newUser);
    res.status(201).json({ Message: "User Created" });

    //For login

    const login = async (req, res) => {
      try {
        const email = req.body.email;
        const password = req.body.password;

        if (!email || !password) {
          return res
            .status(400)
            .json({ message: "Email and password are required" });
        }

        const emailInLowerCase = email.toLowerCase();
        const existingUser = users.find(
          (user) => user.email === emailInLowerCase,
        );

        if (!existingUser) {
          return res.status(400).json({ message: "User doesnt exists" });
        }

        // compare psw with hashed psw in database
        const isPasswordValid = await bcrypt.compare(
          password,
          existingUser.password,
        );

        //check psw is correct or not
        if (!isPasswordValid) {
          return res.status(400).json({ message: "Invalid password" });
        }

        // create a JWT token
        const token = jwt.sign(
          {
            email: existingUser.email,
          },
          process.env.JWT_SECRET, // uses secret key
          {
            expiresIn: "1d", //set expiry time
          },
        );

        return res
          .status(200)
          .json({ message: "Login successful", token: token });
      } catch (error) {
        console.log(error);
        //if it fails return error
        return res.status(500).json({ message: "Something went wrong" });
      }
    };

    const authController = {
      register,
      login,
    };

    module.exports = authController;
  } catch (error) {
    console.log(error);
  }
};
