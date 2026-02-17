import express, { Router } from "express"
import { createCategory, getCategory } from "./category.controller.js"
import { authenticateUser } from "../middlewares/user.authenticate.js"
import { authorizeAdmin } from "../middlewares/admin.authorization.js"

const router : Router = express.Router()

router.post('/v1',authorizeAdmin,createCategory)

router.get('/v1',authenticateUser,getCategory)

export default router