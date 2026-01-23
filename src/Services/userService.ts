import { findbyMail, UserRegister } from "../Queries/userQuery"
import { user } from "../Schema/Schema";

export const UserRegisterService = async (data:{name:string, email:string, password:string}): Promise<user> => {
    const userExists = await findbyMail({email:data.email});
    if(userExists){
        throw new Error("User already exists");
    }
    const user = await UserRegister(data);
    return user
}
