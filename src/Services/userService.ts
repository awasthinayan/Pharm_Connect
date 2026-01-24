import { findbyMail, UserRegister } from "../Queries/userQuery";
import { user } from "../Schema/Schema";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

export const UserRegisterService = async (data: {
  name: string;
  email: string;
  password: string;
}): Promise<user> => {
  try {
    const userExists = await findbyMail({ email: data.email });

    if (userExists) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await UserRegister({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });
    return user;
  } catch (err) {
    console.error("Register Service Error:", err);
    throw err;
  }
};

export const UserLoginService = async (data: {
  email: string;
  password: string;
}): Promise<{ user: user; token: string }> => {
  try {
    const existingUser = await findbyMail({ email: data.email });

    if (!existingUser) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(data.password, existingUser.password);

    if (!isMatch) {
      throw new Error(
        "Invalid credentials, please give correct password and email",
      );
    }

    const token = generateToken({
      id: existingUser._id.toString(),
      email: existingUser.email,
    });

    return {
      token,
      user: existingUser,
    };
  } catch (err) {
    console.error("Login Service Error:", err);
    throw err;
  }
};
