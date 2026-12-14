const express = require("express");
const bodyParser = require("body-parser");
const homeRouter = require("./routes/homeRouter");
const contactRouter = require("./routes/contactRouter");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(homeRouter);
app.use(contactRouter);

app.use((req, res) => {
  res.status(404).send("<h1>404 Page Not Found</h1>");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
