import express from "express";

const app = express();

const logger = async (req, res, next) => {
  console.log(req.path);
  next();
};

const validateUser = async (req, res, next) => {
  if (!req.headers.authorization) {
    return res.send("Not Authorized!");
  }
  req.userId = 1;
  next();
};

const postMiddleware = async (req, res, next) => {
  console.log("Posts Middleware!");
  next();
};

app.use(logger);

app.get("/users", validateUser, async (req, res) => {
  console.log(req.userId);
  res.send("users");
});

// add validateUser to posts route
app.get("/posts", validateUser, postMiddleware, async (req, res) => {
  console.log(req.userId);
  res.send("posts");
});

app.listen(3000, () => {
  console.log("This Server is running on 3000 PORT");
});
