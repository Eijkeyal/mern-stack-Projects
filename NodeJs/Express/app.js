//external module
const express = require("express");
//local module
const requesthandler = require("./user");

const app = express();

app.get("/", (req, res, next) => {
  console.log("Came in first middleware", req.url, req.method);
  next();
});

app.post("/submit-details", (req, res, next) => {
  console.log("Came in second middleware", req.url, req.method);
  res.send("Hello from Express Learning!"); // Send a response
});
app("/", (req, res, next) => {
  console.log("Came in first middleware", req.url, req.method);
});

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
