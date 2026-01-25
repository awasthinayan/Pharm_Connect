import { findbyMail, UserRegister } from "../Queries/userQuery";
import user, { User } from "../Schema/Schema";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";
import { generateOTP } from "../utils/otpGenerate";
import { redisClient } from "../Configs/redisConfig";
import { sendOtpEmail } from "../utils/mailSender";
import { generateSessionId } from "../utils/sessionId";

export const UserRegisterService = async (data: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: user; sessionId: string }> => {
  try {
    // 1️⃣ Check if user already exists
    const userExists = await findbyMail({ email: data.email });
    if (userExists) {
      throw new Error("User already exists");
    }

    // 2️⃣ Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 3️⃣ Create user (unverified initially)
    const user = await UserRegister({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      isVerified: false, // 👈 important
    });

    // 4️⃣ Generate OTP
    const otp = generateOTP();
    const sessionId = generateSessionId();
    // 5️⃣ Store OTP in Redis (5 minutes expiry)

    console.log("otp and session id in service:", otp,sessionId);

      await redisClient.set(`otp:${sessionId}`, otp, { EX: 300 });

      await redisClient.set(`email:${sessionId}`, data.email, { EX: 300 });

    // 6️⃣ Send OTP email
    await sendOtpEmail(data.email, otp);

    console.log(`📩 OTP sent to ${data.email}`);

    return {user,sessionId};
  } catch (err) {
    console.error("Register Service Error:", err);
    throw err;
  }
};

export const verifyOtpService = async (sessionId: string, otp: string) => {
  const savedOtp = await redisClient.get(`otp:${sessionId}`);
  const email = await redisClient.get(`email:${sessionId}`);
  if (!savedOtp || !email) throw new Error("OTP expired or not found");
  if (savedOtp !== otp) throw new Error("Invalid OTP");

  await redisClient.del(`otp:${sessionId}`);
  await redisClient.del(`email:${sessionId}`);

  await User.updateOne({ email }, { isVerified: true });

  return true;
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

    if (!existingUser.isVerified) throw new Error("User not verified");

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

