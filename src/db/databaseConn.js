import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
console.log(process.env.MONGODB_URI);

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (mongoUri === undefined) {
      throw new Error("MONGODB_URI is not defined");
    }

    const instanceConnection = await mongoose.connect(`${mongoUri}/${DB_NAME}`);

    console.log(
      "DATABASE CONNECTED SUCCESSFULLY!",
      instanceConnection.connection.host,
    );
  } catch (error) {
    console.log("DATABASE CONNECTION FAILED!", error?.message);
    process.exit(1);
  }
};

export { connectDB };
