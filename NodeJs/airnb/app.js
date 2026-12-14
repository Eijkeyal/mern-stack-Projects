//core modules
const path = require("path");
//external module
const express = require("express");
//local mmodule
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use("/user", userRouter);
app.use("/host", hostRouter);
const rootDir = require("./utils/pathUtil");
//handling error
app.use((req, res, next) => {
  res.sendFile(path.join(rootDir, "../", "views", "404.html"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
