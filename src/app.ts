import express, { type Application } from "express"
import userRoutes from "./user/user.routes.js"
import productRoutes from "./product/product.routes.js"
import categoryRoutes from "./category/category.routes.js"

const app : Application = express()

app.use(express.json())

app.use('/users',userRoutes)

app.use('/products',productRoutes)

app.use('/categories',categoryRoutes)

export default app
