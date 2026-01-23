import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { PORT } from "./Configs/serverConfig";
import router from "./Routes/userRoutes"

dotenv.config();

const app = express();

app.get("/hi", (req: Request, res: Response) => {
  res.json({ status: "OK from backend (TS + Yarn)" });
});

app.use("/v1/api/user", router)


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
