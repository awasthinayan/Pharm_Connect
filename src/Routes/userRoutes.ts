// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Express } from "express";
import { Router } from "express";
import { registerUserController } from "../Controller/userController";

const router = Router();

router.post("/register", registerUserController);

export default router;