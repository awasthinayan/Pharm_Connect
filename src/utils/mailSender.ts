import nodemailer from "nodemailer";
import { USER_PASS } from "../Configs/serverConfig";
import { USER_MAIL } from "../Configs/serverConfig";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: USER_MAIL,
    pass: USER_PASS, 
  },
});

export const sendOtpEmail = async (email: string, otp: string) => {
  await transporter.sendMail({
    from: USER_MAIL,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It expires in 5 minutes.`,
  });
};
