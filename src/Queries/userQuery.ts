import user, { User } from "../Schema/Schema";

export const UserRegister = async (data: {
  name: string;
  email: string;
  password: string;
  isVerified:boolean;
}): Promise<user> => {
  const newUser = await User.create(data);
  return newUser;
};

export const findbyMail = async (data: {
  email: string;
}): Promise<user | null> => {
  const user = await User.findOne(data);
  return user;
};
