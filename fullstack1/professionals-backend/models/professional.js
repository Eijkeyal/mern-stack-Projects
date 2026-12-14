const mongoose = require("mongoose");

// The same email rule the React form uses. Validating in BOTH places is the point:
// the frontend check is for a helpful message, the backend check is the one that
// actually protects the database. Anyone can bypass the form with Postman or curl.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A schema describes the shape of a document: which fields exist and their rules.
// These rules ("validators") are guardrails — Mongoose rejects any save that breaks them.
const professionalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      // required: [true, message] — the field must be present; the message
      // is what shows up in the validation error if it's missing.
      required: [true, "Name is required"],
      // trim: removes leading/trailing spaces, so "  Ram " is stored as "Ram".
      trim: true,
      // minlength: [n, message] — reject names shorter than n characters.
      minlength: [3, "Name must be at least 3 chars"],
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      // Free text — a job title can be anything ("Doctor", "Graphic Designer"),
      // so there is deliberately no fixed list of allowed values here.
      minlength: [3, "Title must be at least 3 chars"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      // match: [regex, message] — the value must fit the pattern.
      match: [EMAIL_PATTERN, "Enter a valid email address"],
      // NOTE: no `unique` here, unlike User.email. Two professionals sharing a
      // contact address is perfectly normal; only login accounts must be unique.
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [20, "Description must be at least 20 chars"],
    },
    // A "relation": instead of copying the user's data into this document, we
    // store only their _id and point at the User model.
    creator: {
      // ObjectId is the type of MongoDB's _id, so this field holds a User's _id.
      type: mongoose.Schema.Types.ObjectId,
      // ref tells Mongoose WHICH model that _id belongs to. The string must match
      // the name given in mongoose.model("User", ...) exactly.
      // It lets you call .populate("creator") to swap the id for the real user
      // document, e.g. Professional.find().populate("creator", "email").
      ref: "User",
      // Not required (yet): there is no auth middleware, so the POST route has
      // no logged-in user to attribute the record to. Once routes are protected,
      // set creator from the token and make this required.
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  },
);

// A model is the tool we use to read/write documents of this shape.
// Mongoose creates a "professionals" collection in MongoDB from the name "Professional".
const Professional = mongoose.model("Professional", professionalSchema);

module.exports = Professional;
