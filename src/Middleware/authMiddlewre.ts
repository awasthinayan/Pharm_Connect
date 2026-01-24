import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { findbyMail } from "../Queries/userQuery";
import type { AppJwtPayload } from "../utils/jwt";

declare module "express-serve-static-core" {
  interface Request {
    user?: AppJwtPayload;
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const tokenHeader = req.headers["x-access-token"];

    if (!tokenHeader || typeof tokenHeader !== "string") {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = verifyToken(tokenHeader);

    const doesUserExist = await findbyMail({ email: decoded.email });
    if (!doesUserExist) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    console.error("authMiddleware Error:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
