import express from "express";
import cors from "cors";

import booksRoutes from "./routes/books.js";
import membersRoutes from "./routes/members.js";

import { logger } from "./middleware/loggerMiddleware.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(logger);
app.use(express.json());

app.use("/books", booksRoutes);
app.use("/members", membersRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
