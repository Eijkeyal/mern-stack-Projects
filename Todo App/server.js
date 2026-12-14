import dotenv from "dotenv";
import express from "express";
import todosRoutes from "./src/routes/todoRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api/todos", todosRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Todo API is running" });
});

app.listen(PORT, () => {
  console.log(`This application is running on http://localhost:${PORT}`);
});
