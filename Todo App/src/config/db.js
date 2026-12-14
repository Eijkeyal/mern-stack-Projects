/*
connection for mongodb
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Mongo DB Connected:${conn.connection.host}`);
  } catch (error) {
    console.log(`Errror Found:${error.message}`);
    process.exit(1);
  }
};
export default connectDB;

connection for Postgres
import { Pool } from "pg";
export const db = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "2003",
  database: "Todo",
});
*/

//connection for prisma
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const db = new PrismaClient({
  adapter,
});

export default db;
