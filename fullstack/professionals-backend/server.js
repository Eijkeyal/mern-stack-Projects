// Reads the .env file and loads its values into process.env.
// Must run before anything that uses process.env (like the MONGO_URI below).
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Professional = require("./models/professional");
const authController = require("./controller/authController");

const app = express();

// The browser refuses to let a page on localhost:5173 read a response from
// localhost:3000 — different port means different origin. This adds the
// Access-Control-Allow-Origin header that tells it we're happy to be called.
// It's a BROWSER rule, which is why curl and our own tests worked all along.
// Bare cors() allows every origin; in production you'd name yours:
// app.use(cors({ origin: "https://yoursite.com" }))
app.use(cors());

// Middleware: runs on every request before the routes. This one parses a JSON
// request body and puts the result on req.body. Without it, req.body is undefined.
app.use(express.json());

// Some networks fail to resolve MongoDB Atlas addresses; this forces Node to use
// Google's and Cloudflare's public DNS servers instead. Not part of Express.
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Opening the database connection is asynchronous, so it returns a promise:
// .then() runs if it succeeds, .catch() if it fails.
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection error:", error));

// A route = HTTP method + path + handler. The handler receives the incoming
// request (req) and the reply we build (res).
// READ all — find() with no filter returns every document in the collection.
app.get("/api/professionals", async (req, res) => {
  // Every database call can fail (bad connection, invalid data), so wrap it in
  // try/catch. Without it, a rejected promise would crash the server.
  try {
    const professionals = await Professional.find();
    res.status(200).json(professionals); // 200 = OK
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Something went wrong" }); // 500 = our fault
  }
});

// READ one — the ":id" part is a placeholder; whatever the client puts there
// arrives as req.params.id (e.g. /api/professionals/665f1c... → "665f1c...").
app.get("/api/professionals/:id", async (req, res) => {
  try {
    const professional = await Professional.findById(req.params.id);
    // findById returns null when nothing matches — that's a 404, not an error.
    if (professional === null) {
      return res.status(404).json({ message: "Professional not found" });
    }
    res.status(200).json(professional);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

// CREATE — the new data arrives in the request body (thanks to express.json above).
app.post("/api/professionals", async (req, res) => {
  try {
    // Pull the four fields out of the body. These match the React form exactly.
    const name = req.body.name;
    const title = req.body.title;
    const email = req.body.email;
    const description = req.body.description;

    // Never trust the client. Check the input before touching the database.
    if (!name || !title || !email || !description) {
      // 400 = the client sent something wrong, so it's their job to fix it.
      return res
        .status(400)
        .json({ message: "Name, title, email and description are required" });
    }

    // create() validates against the schema and saves in one step.
    // (The model also has a `creator` field, but nothing fills it in yet —
    // that needs auth middleware to tell us who is logged in.)
    const newProfessional = await Professional.create({
      name,
      title,
      email,
      description,
    });
    res.status(201).json(newProfessional); // 201 = Created
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

// UPDATE — needs both the id (which one to change) and a body (what to change to).
app.put("/api/professionals/:id", async (req, res) => {
  try {
    const name = req.body.name;
    const title = req.body.title;
    const email = req.body.email;
    const description = req.body.description;

    if (!name || !title || !email || !description) {
      return res
        .status(400)
        .json({ message: "Name, title, email and description are required" });
    }

    const updatedProfessional = await Professional.findByIdAndUpdate(
      req.params.id,
      { name, title, email, description },
      // new: true       → return the UPDATED document (default returns the old one)
      // runValidators   → apply the schema rules on update too (off by default)
      { new: true, runValidators: true },
    );

    if (updatedProfessional === null) {
      return res.status(404).json({ message: "Professional not found" });
    }

    res.status(200).json(updatedProfessional);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

// DELETE — returns the document it removed, or null if there was nothing to remove.
app.delete("/api/professionals/:id", async (req, res) => {
  try {
    const deletedProfessional = await Professional.findByIdAndDelete(
      req.params.id,
    );

    if (deletedProfessional === null) {
      return res.status(404).json({ message: "Professional not found" });
    }

    res.status(200).json({ message: "Professional deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
});

// Auth routes. The handlers live in controller/authController.js instead of
// inline here — keeping routes thin and logic in a controller is the usual way
// to stop server.js growing forever.
app.post("/api/register", authController.register);
app.post("/api/login", authController.login);

// Start listening for requests. Nothing after this runs until the server stops.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server live on port ${PORT}`);
});
