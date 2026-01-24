import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
export const DB_URL = process.env.DB_URL;
export const secretKey = process.env.secretKey;

if (!DB_URL) {
  throw new Error("❌ DB_URL is not defined in .env file");
}

if (!secretKey) {
  throw new Error("JWT_SECRET is not defined in .env");
}
