import dotenv from "dotenv";
dotenv.config();

import express from "express";
import type { Request, Response } from "express";
import { PORT } from "./Configs/serverConfig";
import router from "./Routes/userRoutes";
import ConnectDB from "./Configs/dbConfig";
import { connectRedis } from "./Configs/redisConfig";

const app = express();

ConnectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/hi", (req: Request, res: Response) => {
  res.json({ status: "OK from backend (TS + Yarn)" });
});

connectRedis();

app.use("/v1/api/user", router);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
