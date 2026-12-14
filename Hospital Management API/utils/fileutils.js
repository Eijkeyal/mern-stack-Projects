import fs from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Get __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read data from JSON file
export const readData = async (filename) => {
  try {
    const data = await fs.readFile(
      join(__dirname, "../data", filename),
      "utf-8",
    );

    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Write data to JSON file
export const writeData = async (filename, data) => {
  await fs.writeFile(
    join(__dirname, "../data", filename),
    JSON.stringify(data, null, 2),
    "utf-8",
  );
};

// Find an item by ID
export const findById = (items, id) => {
  return items.find((item) => item.id === parseInt(id));
};

// Generate the next available ID
export const getNextId = (items) => {
  if (items.length === 0) {
    return 1;
  }

  return Math.max(...items.map((item) => item.id)) + 1;
};
