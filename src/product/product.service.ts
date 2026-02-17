import { BAD_REQUEST_ERROR } from "../utils/errors/BadRequestError.js";
import { NOTFOUND_ERROR } from "../utils/errors/NotfoundError.js";
import { VALIDATION_ERROR } from "../utils/errors/ValidationError.js";
import ProductModel, { type ProductDocument } from "./product.model.js";
import type { Product, ProductId } from "./product.types.js";
import type { CategoryId } from "../category/category.type.js";


export async function addProduct(product:Product):Promise<Product>{
    try{
        const createdProduct = await ProductModel.create(product)

        return {
            id: createdProduct._id.toString(),
            name: createdProduct.name,
            price: createdProduct.price,
            details: createdProduct.details,
            stockQuantity: createdProduct.stockQuantity,
            categoryId: createdProduct.categoryId.toString()
        };
    }
    catch(err:any){
        if(err?.name==="ValidationError"){
            throw new VALIDATION_ERROR(err?.message)
        }
        throw err
    }
}

export async function getProductById(productId:ProductId):Promise<Product>{
    try{
        const product = await ProductModel.findById(productId)

        if(!product){
            throw new NOTFOUND_ERROR(`Product with the requested Id not found`)
        }
        
        return {
            id: product._id.toString(),
            name: product.name,
            price: product.price,
            details: product.details,
            stockQuantity: product.stockQuantity,
            categoryId: product.categoryId.toString()
        };

    }
    catch(err:any){
        throw err
    }
}

export async function getAllProductsByCategoryId(categoryId:CategoryId):Promise<Product[]>{
    try{
        const products : ProductDocument[] = await ProductModel.find({categoryId:categoryId})

        if(!products || products.length===0){
            throw new NOTFOUND_ERROR(`No products with the requested categoryId`)
        }

       return products.map((product) => {
            return {
                id: product._id.toString(),
                name: product.name,
                price: product.price,
                details: product.details,
                stockQuantity: product.stockQuantity,
                categoryId: product.categoryId.toString()
            };
       });

    }
    catch(err:any){
        throw err
    }
}

export async function updateProductById(productId:ProductId,productDetails:Product):Promise<Product>{
    try{
        const existingProduct : Product = await getProductById(productId)

        const updatedProduct = await ProductModel.findByIdAndUpdate(productId,productDetails,{new:true})

        if(updatedProduct===null){
            throw new BAD_REQUEST_ERROR(`Failed to update the product`)
        }

        return {
            id: updatedProduct._id.toString(),
            name: updatedProduct.name,
            price: updatedProduct.price,
            details: updatedProduct.details,
            stockQuantity: updatedProduct.stockQuantity,
            categoryId: updatedProduct.categoryId.toString()
        };

    }
    catch(err:any){
        if(err instanceof NOTFOUND_ERROR){
            throw new NOTFOUND_ERROR(`Requested prodcut not found to update`)
        }
        throw err
    }
}

export async function deleteProductById(productId:ProductId):Promise<Product>{
    try{
        const existingProduct : Product = await getProductById(productId)

        const deletedProduct = await ProductModel.findByIdAndDelete(productId)

        if(!deletedProduct){
            throw new BAD_REQUEST_ERROR(`Failed to delete the requested product`)
        }

        return {
            id: deletedProduct._id.toString(),
            name: deletedProduct.name,
            price: deletedProduct.price,
            details: deletedProduct.details,
            stockQuantity: deletedProduct.stockQuantity,
            categoryId: deletedProduct.categoryId.toString()
        };

    }
    catch(err:any){
        if(err instanceof NOTFOUND_ERROR){
            throw new NOTFOUND_ERROR(`The requested product to delete is not found`)
        }
        throw err
    }
}