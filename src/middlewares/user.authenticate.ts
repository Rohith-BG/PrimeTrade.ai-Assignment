import type { NextFunction, Request, Response } from "express";
import { UNAUTHORIZED_ERROR } from "../utils/errors/UnauthorizedError.js";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import type { JWT_TOKEN } from "../utils/token/token.types.js";
import { getUserById } from "../user/user.service.js";
import type { User } from "../user/user.types.js";
import { NOTFOUND_ERROR } from "../utils/errors/NotfoundError.js";
dotenv.config()

export async function authenticateUser(req:Request,res:Response,next:NextFunction) {
  try {
    const header = req?.headers?.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        throw new UNAUTHORIZED_ERROR(`Unauthorised`)
    }

    const token : JWT_TOKEN = header?.split(" ")[1] as string

    const payload = jwt.verify(token,process.env.JWT_SECRET!) as { id:string,roles:string[]}

    const user : User = await getUserById(payload?.id)

    next();

  } catch (err:any) {
    if(err instanceof NOTFOUND_ERROR){
        res.status(404).json(`User with the id not exists`)
    }
    else res.status(err?.statusCode).json(err?.message)
  }
}
