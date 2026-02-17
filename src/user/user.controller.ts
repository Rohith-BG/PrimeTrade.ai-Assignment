import type { Request, Response } from "express";
import { validateUserDetailsBody } from "./user.validation.js";
import { createUser } from "./user.service.js";
import type { JWT_TOKEN } from "../utils/token/token.types.js";
import { generateToken } from "../utils/token/generateJWT.token.js";
import type { User } from "./user.types.js";
import { STATES } from "mongoose";
import { STATUSCODE } from "../utils/constants/statusCodes.js";



export async function registerUser(req:Request,res:Response){
    try{
        const userDetails = validateUserDetailsBody(req?.body)
        
        const user : User = await createUser(userDetails?.name,userDetails?.password)

        const token : JWT_TOKEN = generateToken({
            id:user?.id as string,
            roles:user?.roles
        })

        res.status(STATUSCODE?.CREATED).json({
            user,
            token
        })
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}

export async function loginUser(req:Request,res:Response){
    try{
        const userDetails = validateUserDetailsBody(req?.body)

        const user = await getUserByName(userDetails?.name)

        
    }
}