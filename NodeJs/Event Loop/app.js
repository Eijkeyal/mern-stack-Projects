const server = require("http");
const userHandler = require("./user");
const server = http.createServer(userHandler);
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`server is running on address http  `);
});
