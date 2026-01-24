import { Router } from "express";
import {
  registerUserController,
  UserLoginController,
} from "../Controller/userController";

const router = Router();

router.post("/register", registerUserController);
router.post("/login", UserLoginController);

export default router;
