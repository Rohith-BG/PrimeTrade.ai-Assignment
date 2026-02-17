import type { Request, Response } from "express";
import type { Category, CategoryId, CategoryName } from "./category.type.js";
import { validateCategoryId, validateCategoryName } from "./category.validation.js";
import { addCategory, getCategoryById } from "./category.service.js";
import { STATUSCODE } from "../utils/constants/statusCodes.js";


export async function createCategory(req:Request,res:Response) {
    try{
        const name : CategoryName = validateCategoryName(req?.query?.name)

        const category : Category = await addCategory(name)

        res.status(STATUSCODE?.CREATED)?.json(category)
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}

export async function getCategory(req:Request,res:Response){
    try{
        const categoryId : CategoryId = await validateCategoryId(req?.query?.id)

        const category : Category = await getCategoryById(categoryId)

        res.status(STATUSCODE?.OK).json(category)
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}