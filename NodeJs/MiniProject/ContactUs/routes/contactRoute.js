//core modules
const path = require("path");
//external module
const express = require("express");
//local module
const rootDir = require("../utils/pathUtil"); // FIXED: changed from routeDir to rootDir

const contactRouter = express.Router();

// GET - Show contact form
contactRouter.get("/contact-us", (req, res, next) => {
  console.log("Handling /contact-us for GET", req.url, req.method);
  res.sendFile(path.join(rootDir, "views", "contact-us.html"));
});

// POST - Handle form submission
contactRouter.post("/contact-us", (req, res, next) => {
  // FIXED: changed from GET to POST
  console.log("Handling /contact-us for POST", req.url, req.method);
  console.log("Form Data:", req.body);
  res.sendFile(path.join(rootDir, "views", "contact-success.html")); // FIXED: spelling
});

module.exports = contactRouter;
