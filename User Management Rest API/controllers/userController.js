const { readUsers, writeUsers } = require("../utils/fileHandler");

// for GET request
function getUsers(req, res) {
  readUsers((err, users) => {
    res.end(JSON.stringify(users));
  });
}

// for POST request
function createUsers(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const user = JSON.parse(body);

    readUsers((err, users) => {
      user.id = users.length + 1;
      users.push(user);

      writeUsers(users, () => {
        res.end(JSON.stringify(user));
      });
    });
  });
}

// for PUT request
function updateUsers(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const updatedUser = JSON.parse(body);

    readUsers((err, users) => {
      const index = users.findIndex((user) => user.id === updatedUser.id);

      users[index] = updatedUser;

      writeUsers(users, () => {
        res.end(JSON.stringify(updatedUser));
      });
    });
  });
}

// for DELETE request
function deleteUsers(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const data = JSON.parse(body);

    readUsers((err, users) => {
      const newUsers = users.filter((user) => user.id !== data.id);

      writeUsers(newUsers, () => {
        res.end("User Deleted");
      });
    });
  });
}

module.exports = {
  getUsers,
  createUsers,
  updateUsers,
  deleteUsers,
};
