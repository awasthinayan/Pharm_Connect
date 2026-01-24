import mongoose from "mongoose";
import { DB_URL } from "./serverConfig";

export default async function ConnectDB() {
  try {
    await mongoose.connect(DB_URL as string);
    console.log("Database connected Successfully");
  } catch (err) {
    console.log("Something went wrong");
    throw err;
  }
}
