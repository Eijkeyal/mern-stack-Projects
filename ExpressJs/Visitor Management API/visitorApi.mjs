import express from "express";

const app = express();

app.use(express.json());

const visitors = [];
let nextId = 1;
let isMaintainMode = false;

// logger middleware
const loggerMiddleware = (req, res, next) => {
  console.log(`\n[${new Date().toISOString()}] ${req.method} ${req.url}`);
  //check for req.body existence
  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", req.body);
  }
  next();
};

// request time middleware
const requestTimeMiddleware = (req, res, next) => {
  req.requestTime = new Date();
  console.log(`Request at: ${req.requestTime.toLocaleTimeString()}`);
  next();
};

// maintenance mode middleware
const maintenanceMiddleware = (req, res, next) => {
  if (isMaintainMode) {
    return res.status(503).json({
      error: "Service Unavailable",
      message: "API is under maintenance. Please try again later.",
      timeStamp: new Date().toISOString(),
    });
  }
  next();
};

// validate visitor data middleware
const validateVisitorMiddleware = (req, res, next) => {
  const { name, email, phone, purpose } = req.body;
  const errors = [];

  if (!name) errors.push("Name is required.");
  if (!email) errors.push("Email cannot be empty.");
  if (!phone) errors.push("Phone number is required.");
  if (!purpose) errors.push("Purpose of visit is required.");

  if (email && !email.includes("@")) {
    errors.push("Email must contain @ keyword.");
  }
  if (phone && phone.length < 10) {
    errors.push("Phone Number cannot be less than 10 Digits.");
  }
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  console.log("Validation Passed");
  next();
};

// visitor exists middleware
const visitorExistsMiddleware = (req, res, next) => {
  const id = parseInt(req.params.id);
  const visitor = visitors.find((v) => v.id === id);
  if (!visitor) {
    console.log(`Visitor ${id} not found`);
    return res.status(404).json({
      error: "Not Found",
      message: `Visitor with id ${id} doesn't exist.`,
    });
  }
  req.visitor = visitor;
  console.log(`Visitor ${id} found`);
  next();
};

// controllers
const getVisitors = (req, res) => {
  console.log(`Returning ${visitors.length} visitors`);
  res.json({
    count: visitors.length,
    visitors: visitors,
    requestTime: req.requestTime,
  });
};

const createVisitors = (req, res) => {
  const { name, email, phone, purpose } = req.body;
  const newVisitor = {
    id: nextId++,
    name,
    email,
    phone,
    purpose,
    entryTime: new Date(),
    exitTime: null,
  };
  visitors.push(newVisitor);
  console.log(`Visitor ${newVisitor.id} created: ${name}`);
  res.status(201).json({
    message: "Visitor registered Successfully",
    visitor: newVisitor,
  });
};

const deleteVisitors = (req, res) => {
  const id = parseInt(req.params.id);
  const index = visitors.findIndex((v) => v.id === id);
  visitors.splice(index, 1);
  console.log(`Visitor ${id} deleted`);
  res.json({
    message: `Visitor ${id} deleted Successfully`,
    remaining: visitors.length,
  });
};
app.post("/admin/maintenance", (req, res) => {
  isMaintainMode = !isMaintainMode;
  console.log(`Maintenance mode: ${isMaintainMode ? "ON" : "OFF"}`);
  res.json({
    message: `Maintenance mode: ${isMaintainMode ? "enabled" : "disabled"}`,
    status: isMaintainMode,
  });
});
app.get(
  "/visitors",
  loggerMiddleware,
  requestTimeMiddleware,
  maintenanceMiddleware,
  getVisitors,
);

app.post(
  "/visitors",
  loggerMiddleware,
  requestTimeMiddleware,
  maintenanceMiddleware,
  validateVisitorMiddleware,
  createVisitors,
);

app.delete(
  "/visitors/:id",
  loggerMiddleware,
  requestTimeMiddleware,
  maintenanceMiddleware,
  visitorExistsMiddleware,
  deleteVisitors,
);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  console.log("\nAvailable Routes:");
  console.log("GET /visitors - List all visitors");
  console.log("POST /visitors - Register new visitor");
  console.log("DELETE /visitors/:id - Delete visitor");
  console.log("POST /admin/maintenance - Toggle maintenance mode");
});
