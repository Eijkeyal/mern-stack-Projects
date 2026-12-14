const http = require("http");

const {
  getUsers,
  createUsers,
  updateUsers,
  deleteUsers,
} = require("./controllers/userController");

const server = http.createServer((req, res) => {
  // for GET route
  if (req.url === "/users" && req.method === "GET") {
    getUsers(req, res);
  }

  // for POST route
  else if (req.url === "/users" && req.method === "POST") {
    createUsers(req, res);
  }

  // for PUT route
  else if (req.url === "/users" && req.method === "PUT") {
    updateUsers(req, res);
  }

  // for DELETE route
  else if (req.url === "/users" && req.method === "DELETE") {
    deleteUsers(req, res);
  }

  // error handling
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Page Not Found",
      }),
    );
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

/*const http = require("http");
const {
  getUsers,
  createUsers,
  updateUsers,
  deleteUsers,
} = require("./controllers/userController");
const server = http.createServer((req, res) => {
  //for get request
  if (req.url === "/users" && req.method === "GET") {
    getUsers(req, res);
    res.writeHead(200, { "Content-Type": "application-json" });
    res.end(
      JSON.stringify({
        message: "User data received",
      }),
    );
  } else if (req.url === "/users" && req.method === "POST") {
    createUsers(req, res);
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Users Created",
      }),
    );
  } else if (req.url === "/users" && req.method === "PUT") {
    updateUsers(req, res);
    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Data updated",
      }),
    );
  } else if (req.url === "/users" && req.method === "DELETE") {
    deleteUsers(req, res);
    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Users Deleted",
      }),
    );
  } else {
    res.writeHead(404, {
      "Content-Type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Page not Found",
      }),
    );
  }
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`This Server is runnning on http://localhost:${PORT}`);
});
*/
