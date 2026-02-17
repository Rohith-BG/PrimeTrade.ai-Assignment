import type { Request, Response } from "express";
import { STATUSCODE } from "../utils/constants/statusCodes.js";
import { addProduct, deleteProductById, getAllProductsByCategoryId, getProductById, updateProductById } from "./product.service.js";
import type { Product, ProductId } from "./product.types.js";
import { validateProductBody, validateProductId } from "./product.vaidation.js";
import { validateCategoryId } from "../category/category.validation.js";
import type { CategoryId } from "../category/category.type.js";


export async function createProduct(req:Request,res:Response){
    try{
        const productDetails : Product = validateProductBody(req?.body)

        const product : Product = await addProduct(productDetails)

        res.status(STATUSCODE?.CREATED).json(product)
    }
    catch(err:any){
        res.status(err?.message)?.json(err?.message)
    }
}

export async function getProduct(req:Request,res:Response){
    try{
        const productId : ProductId = validateProductId(req?.query?.id)

        const product : Product = await getProductById(productId)

        res.status(STATUSCODE?.OK).json(product)
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}

export async function getProductsByCategory(req:Request,res:Response){
    try{
        const categoryId : CategoryId = validateCategoryId(req?.query?.id)

        const products : Product[] = await getAllProductsByCategoryId(categoryId)

        res.status(STATUSCODE?.OK)?.json(products)

    }
    catch(err:any){
        res.status(err?.statusCode)?.json(err?.message)
    }
}

export async function updateProduct(req:Request,res:Response){
    try{
        const updateProductDetails : Product = validateProductBody(req?.body)

        const productId : ProductId = validateProductId(req?.query?.id)

        const product : Product = await updateProductById(productId,updateProductDetails)

        res.status(STATUSCODE?.OK).json(product)
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}

export async function deleteProduct(req:Request,res:Response){
    try{
        const productId : ProductId = validateProductId(req?.query?.id)

        const product : Product = await deleteProductById(productId)

        res.status(STATUSCODE?.OK)?.json(product)
    }
    catch(err:any){
        res.status(err?.statusCode).json(err?.message)
    }
}