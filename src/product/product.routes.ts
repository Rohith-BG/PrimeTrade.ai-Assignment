import express, { Router } from "express"
import { createProduct, deleteProduct, getProduct, updateProduct } from "./product.controller.js"
import { authorizeAdmin } from "../middlewares/admin.authorization.js"
import { authenticateUser } from "../middlewares/user.authenticate.js"

const router : Router = express.Router()

router.post('/v1',authorizeAdmin,createProduct)

router.get('/v1',authenticateUser,getProduct)

router.get('/v1/category',authenticateUser,getProductsByCategory)

router.put('/v1',authorizeAdmin,updateProduct)

router.delete('/v1',authenticateUser,deleteProduct)

export default router
