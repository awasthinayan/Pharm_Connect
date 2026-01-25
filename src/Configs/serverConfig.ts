import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
export const DB_URL = process.env.DB_URL;
export const secretKey = process.env.secretKey;
export const USER_MAIL = process.env.USER_MAIL;
export const USER_PASS = process.env.USER_PASS;
export const REDIS_URL = process.env.REDIS_URL;
export const REDIS_LOCAL_URL = process.env.REDIS_LOCAL_URL  

if(!REDIS_LOCAL_URL){
  throw new Error("❌ REDIS_LOCAL_URL is not defined in .env file")
}

if(!REDIS_URL){
  throw new Error("❌ REDIS_URL is not defined in .env file")
}

if(!USER_MAIL){
  throw new Error("❌ USER_MAIL is not defined in .env file");
}

if(!USER_PASS){
  throw new Error("❌ USER_MAIL is not defined in .env file");
}

if (!DB_URL) {
  throw new Error("❌ DB_URL is not defined in .env file");
}

if (!secretKey) {
  throw new Error("JWT_SECRET is not defined in .env");
}
