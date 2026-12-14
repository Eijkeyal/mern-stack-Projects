import express from "express";
import { query } from "express-validator";

const app = express();
app.use(express.json());

//using middleware
const loggingMiddleware = (request, response, next) => {
  console.log(`${request.method} - ${request.url}`);
  next();
};
app.use(loggingMiddleware);

const PORT = process.env.PORT || 3000;
const mockUsers = [
  { id: 1, username: "Eijkeyal", displayName: "Eijkeyal" },
  { id: 2, username: "Hari", displayName: "Hari" },
  { id: 3, username: "Ram", displayName: "Ram" },
  { id: 4, username: "Cimona", displayName: "Cimona" },
  { id: 5, username: "Jessica", displayName: "Jessica" },
];

// GET all users with filtering
app.get(
  "/api/users",
  query("filter").isString().notEmpty(),
  (request, response) => {
    console.log(request.query);
    console.log(request["express-validator#context"]);
    const {
      query: { filter, value },
    } = request;

    if (!filter && !value) {
      return response.send(mockUsers);
    }

    if (!filter || !value) {
      return response.status(400).send({
        msg: "Both 'filter' and 'value' query parameters are required",
      });
    }

    const filteredUsers = mockUsers.filter((user) => {
      const userValue = user[filter];
      if (userValue === undefined || userValue === null) {
        return false;
      }
      return userValue
        .toString()
        .toLowerCase()
        .includes(value.toString().toLowerCase());
    });

    return response.send(filteredUsers);
  },
);

// POST route
app.post("/api/users", (request, response) => {
  console.log("Request body:", request.body);
  const { body } = request;

  // Validate required fields
  if (!body.username || !body.displayName) {
    return response.status(400).send({
      msg: "Both 'username' and 'displayName' are required fields",
    });
  }

  // Check for duplicate username
  const existingUser = mockUsers.find(
    (user) => user.username.toLowerCase() === body.username.toLowerCase(),
  );
  if (existingUser) {
    return response.status(409).send({
      msg: `User with username '${body.username}' already exists`,
    });
  }

  // Generate new ID
  const newId =
    mockUsers.length > 0 ? mockUsers[mockUsers.length - 1].id + 1 : 1;

  //Spread body first, then add ID to override any ID in body
  const newUser = {
    ...body, // Include username, displayName, etc.
    id: newId, // Generated ID overrides any ID sent in body
  };
  mockUsers.push(newUser);
  console.log("New user added:", newUser);
  console.log("All users:", mockUsers);

  return response.status(201).send(newUser);
});

// GET user by ID
app.get("/api/users/:id", (request, response) => {
  console.log(request.params);
  const parsedId = parseInt(request.params.id);

  if (isNaN(parsedId)) {
    return response.status(400).send({ msg: "Bad Request. Invalid Id" });
  }

  const findUser = mockUsers.find((user) => user.id === parsedId);
  if (!findUser) {
    return response.sendStatus(404);
  }
  return response.send(findUser);
});

// GET products
app.get("/api/products", (request, response) => {
  response.send([
    { id: 1, name: "chicken Chilly", price: 200 },
    { id: 2, name: "chicken Chowmein", price: 100 },
    { id: 3, name: "chicken MoMo", price: 220 },
    { id: 4, name: "Buff Momo", price: 180 },
  ]);
});

app.put("/api/users/:id", (request, response) => {
  const {
    body,
    params: { id },
  } = request;

  const parsedId = parseInt(id);

  if (isNaN(parsedId)) {
    return response.sendStatus(400);
  }

  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);

  if (findUserIndex === -1) {
    return response.sendStatus(404);
  }

  mockUsers[findUserIndex] = { id: parsedId, ...body };
  return response.status(200).json(mockUsers[findUserIndex]);
});

app.get(
  "/",
  (request, response, next) => {
    console.log("Base URL 1");
    next();
  },
  (request, response, next) => {
    console.log("Base URL 2");
    next();
  },
  (request, response, next) => {
    console.log("Base URL 3");
    next();
  },
  (request, response, next) => {
    console.log("Base URL 4");
    next();
  },
  (request, response) => {
    response.status(201).send({ msg: "Hello" });
  },
);

//patch request - FIXED: added /api prefix
app.patch("/api/users/:id", (request, response) => {
  const { id } = request.params;
  const { body } = request;

  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return response.sendStatus(400);
  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);
  if (findUserIndex === -1) return response.sendStatus(404);
  mockUsers[findUserIndex] = { ...mockUsers[findUserIndex], ...body };

  return response.status(200).json(mockUsers[findUserIndex]);
});

//delete request - FIXED: added 1 to splice to delete only that user
app.delete("/api/users/:id", (request, response) => {
  const {
    params: { id },
  } = request;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return response.sendStatus(400);
  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);
  if (findUserIndex === -1) return response.status(404);
  mockUsers.splice(findUserIndex, 1);
  return response.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Running on Port ${PORT}`);
});
