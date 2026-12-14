const mongoose = require("mongoose");

// The shape of an account. Same idea as the Professional schema: describe the
// fields, and let Mongoose reject any save that breaks the rules.
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      // lowercase: normalizes the value on save, so "Test@Mail.com" is stored
      // as "test@mail.com". Note this only applies when WRITING — searches still
      // need to lowercase the email themselves (see authController).
      lowercase: true,
      // unique: builds a database index that refuses two documents with the
      // same email. It is NOT a validator — it fails with a raw MongoDB error,
      // so the controller still does its own friendly duplicate check.
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      // We store the bcrypt HASH here, never the plain-text password. That's
      // why there is no minlength rule: the hash is always 60 characters, so a
      // length check here would tell us nothing about the real password.
      // Rules about password strength belong in the controller, before hashing.
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  },
);

// Creates a "users" collection in MongoDB from the name "User".
// That exact name "User" is what other schemas point at with `ref: "User"`.
const User = mongoose.model("User", userSchema);

module.exports = User;
