import { NOTFOUND_ERROR } from "../utils/errors/NotfoundError.js";
import CategoryModel from "./category.model.js";
import type { Category, CategoryId, CategoryName } from "./category.type.js";

export async function addCategory(categoryName:CategoryName):Promise<Category> {
    try{
        const category = await CategoryModel.create({name:categoryName})

        return {
            id:category?._id.toString(),
            name:category?.name,
            createdAt:category?.createdAt,
            updatedAt:category?.updatedAt
        }
        
    }
    catch(err:any){
        throw err
    }
}

export async function getCategoryById(categoryId:CategoryId):Promise<Category>{
    try{
        const category  = await CategoryModel.findById(categoryId)

        if(!category){
            throw new NOTFOUND_ERROR(`Category with the requested categoryId is not found`)
        }

        return {
            id:category?._id.toString(),
            name:category?.name,
            createdAt:category?.createdAt,
            updatedAt:category?.updatedAt
        }
    }
    catch(err:any){
        throw err
    }
}