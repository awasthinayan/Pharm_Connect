import { Router } from "express";
import {
  registerUserController,
  UserLoginController,
  verifyOtpController
} from "../Controller/userController";

const router = Router();

router.post("/register", registerUserController);
router.post("/verify-otp", verifyOtpController);
router.post("/login", UserLoginController);

export default router;
