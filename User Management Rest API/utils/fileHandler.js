const fs = require("node:fs");
const path = require("node:path");

const filepath = path.join(__dirname, "../data/users.json");
function readUsers(callback) {
  fs.readFile(filepath, "utf8", (err, data) => {
    if (err) {
      return callback(err, null);
    }
    const users = JSON.parse(data);
    callback(null, users);
  });
}
function writeUsers(users, callback) {
  fs.writeFile(filepath, JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return callback(err);
    }
    callback(null);
  });
}
module.exports = { readUsers, writeUsers };
