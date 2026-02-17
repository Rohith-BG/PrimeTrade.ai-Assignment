import { NOTFOUND_ERROR } from "../utils/errors/NotfoundError.js";
import UserModel from "./user.model.js";
import type { User, UserId, Username } from "./user.types.js";

export async function createUser(name:string,password:string): Promise<User> {
    try {
        const createdUser = await UserModel.create({
            name,
            password
        });

        return {
            id: createdUser._id.toString(),
            name: createdUser.name,
            roles: createdUser.roles
        };

    } catch (err: any) {
        throw err;
    }
}

export async function getUserByName(userName:Username):Promise<User>{
    try{
        const user = await UserModel.findOne({name:userName})

        if(!user){
            throw new NOTFOUND_ERROR(`User with the username requested not found`)
        }

        return {
            id: user._id.toString(),
            name: user.name,
            password:user?.password,
            roles: user.roles,
            createdAt:user?.createdAt,
            updatedAt:user?.updatedAt
        }
    }
    catch(err:any){
        throw err
    }
}

export async function getUserById(userId:UserId):Promise<User>{
    try{
        const user = await UserModel.findById(userId)

        if(!user){
            throw new NOTFOUND_ERROR(`User with the id requested not found`)
        }

        return {
            id: user._id.toString(),
            name: user.name,
            password:user?.password,
            roles: user.roles,
            createdAt:user?.createdAt,
            updatedAt:user?.updatedAt
        }
    }
    catch(err:any){
        throw err
    }
}