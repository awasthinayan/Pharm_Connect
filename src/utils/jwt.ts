import jwt, { JwtPayload as JwtLibPayload } from "jsonwebtoken";
import { secretKey } from "../Configs/serverConfig";

export interface AppJwtPayload extends JwtLibPayload {
  id: string;
  email: string;
}

export const generateToken = (payload: AppJwtPayload): string => {
  return jwt.sign(payload, secretKey as string, { expiresIn: "1d" });
};

export const verifyToken = (token: string): AppJwtPayload => {
  return jwt.verify(token, secretKey as string) as AppJwtPayload;
};
