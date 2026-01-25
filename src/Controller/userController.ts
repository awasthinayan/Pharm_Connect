import { Request, Response } from "express";
import { UserLoginService, UserRegisterService, verifyOtpService } from "../Services/userService";
import { error } from "node:console";

export const registerUserController = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    // Call the service
    const user = await UserRegisterService({ name, email, password });

    // Success response
    res.status(201).json({
      success: true,
      message: "OTP send Successfuly to you mail",
      user,
    });
  } catch (error: unknown) {
    // Error response
    res.status(400).json({
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const verifyOtpController = async (req: Request, res: Response) => {
  try {
    const { otp, sessionId } = req.body;

    if (!otp || !sessionId) {
      return res.status(400).json({ message: "OTP and sessionId required" });
    }

    await verifyOtpService(sessionId, otp);

    res.json({ message: "OTP verified. You can now login." });
  } catch (err: unknown) {
    res.status(400).json({
      message: err instanceof Error ? err.message : "OTP verification failed",
    });
  }
};


export const UserLoginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const result = await UserLoginService({ email, password });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: result.user,
        token: result.token,
      },
    });
  } catch (err: unknown) {
    console.error("UserLoginController Error:", error);

    return res.status(401).json({
      success: false,
      message: err instanceof error || "Login failed",
    });
  }
};
