import express, { Router } from "express"
import { loginUser, registerUser } from "./user.controller.js"

const router : Router = express.Router()

router.post('/v1/register',registerUser)

router.post('/v1/login',loginUser)

export default router