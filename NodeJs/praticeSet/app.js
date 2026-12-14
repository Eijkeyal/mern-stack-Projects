//external Modules
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

const PORT = 3000;

app.use((req, res, next) => {
  console.log("First Dummy middleware", req.url, req.method);
  next();
});
app.use((req, res, next) => {
  console.log("Second Dummy middleware", req.url, req.method);
  next();
});
/*app.use((req, res, next) => {
  console.log("Third middleware", req.url, req.method);
  res.send("<h1>Welcome to Express Learning</h1>");
  next();
});*/
app.get("/", (req, res, next) => {
  console.log("Handling / for GET ", req.url, req.method);
  res.send("<h1>Welcome to Express Learning</h1>");
});
app.get("/contact-us", (req, res, next) => {
  console.log("Handling /contact-us for GET ", req.url, req.method);
  res.send(`
    <h1>Please give your details</h1>
    <form action="/contact-us" method="POST">
      <input type="text" name="name" placeholder="Enter your name"/>
      <br/>
      <input type="email" name="email" placeholder="Enter your Email"/>
      <br/>
      <input type="submit" value="Submit"/>
    </form>
  `);
});

app.post("/contact-us", (req, res, next) => {
  console.log("First Handling", req.url, req.method, res.body);
  res.send(`<h1>we will contact you shortly</h1>`);
  next();
});
app.use(bodyParser.urlencoded());
app.post("/contact-us", (req, res, next) => {
  console.log("Handling/contact-us for POST", req.url, req.method, res.body);
  res.send(`<h1>we will contact you shortly</h1>`);
});

app.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
