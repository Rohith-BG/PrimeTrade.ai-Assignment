import z from "zod"
import { BAD_REQUEST_ERROR } from "../utils/errors/BadRequestError.js"
import { VALIDATION_ERROR } from "../utils/errors/ValidationError.js"

export  function validateCategoryId(categoryId:unknown){
    try{
        if(categoryId===undefined){
            throw new BAD_REQUEST_ERROR(`Query param of the categoryId is required`)
        }
        const categoryIdSchema = z.string(`CategoryId must be of type string`)
        .trim()
        .min(1,`CategoryId cannot be  empty`)
    
        const vadlidationResponse = categoryIdSchema.safeParse(categoryId)

        if(!vadlidationResponse?.success){
            throw new VALIDATION_ERROR(vadlidationResponse?.error?.message)
        }

        return vadlidationResponse?.data

    }
    catch(err:any){
        throw err
    }
}