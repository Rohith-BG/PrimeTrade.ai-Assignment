import type { NextFunction, Request, Response } from "express";
import { UNAUTHORIZED_ERROR } from "../utils/errors/UnauthorizedError.js";
import type { JWT_TOKEN } from "../utils/token/token.types.js";
import jwt from "jsonwebtoken"
import { FORBIDDEN_ERROR } from "../utils/errors/ForbiddenError.js";

export async function authorizeAdmin(req:Request,res:Response,next:NextFunction) {
  try {
    const header = req?.headers?.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      throw new UNAUTHORIZED_ERROR(`User unauthorized to access the resource`)
    }

    const token : JWT_TOKEN = header.split(" ")[1] as string

    const payload = jwt.verify(token,process.env.JWT_SECRET!) as {
      userId: string;
      roles: string[];
    };

    if (!payload.roles || !payload.roles.includes("ADMIN")) {
        throw new FORBIDDEN_ERROR(`User not authorised to access the resource`)
    }

    next();

  } catch (err:any) {
    res.status(err?.statusCode).json(err?.message)
  }
}
