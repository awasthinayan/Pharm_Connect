import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { PORT } from "./Configs/serverConfig";

dotenv.config();

const app = express();

app.get("/hi", (req: Request, res: Response) => {
  res.json({ status: "OK from backend (TS + Yarn)" });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
