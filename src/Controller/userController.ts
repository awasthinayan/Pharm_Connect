import { Request, Response } from "express";
import { UserRegisterService } from "../Services/userService";

export const registerUserController = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        // Call the service
        const user = await UserRegisterService({ name, email, password });

        // Success response
        res.status(201).json({
            success: true,
            message: "User registered successfully",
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
