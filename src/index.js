import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import connectDatabase from "./config/Database.js"
import userRoutes from "./routes/userRoutes.js" 
import blogRoutes from "./routes/blogRoutes.js"

dotenv.config({
    path : "./.env"
})


const app = express()
const PORT = process.env.PORT

app.use(cookieParser())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended : true }))

app.use("/api/user" , userRoutes)
app.use("/api/blog" , blogRoutes)

app.use((err ,req , res , next) => {
    const statusCode = err.statusCode || 500
    const message = err.message || "Internal Server Error"

    res.status(statusCode).json({
        success : false,
        message,
        err : err.errors || [],
        ...(process.env.NODE_ENV === "development" && { stack : err.stack })
    })

})

connectDatabase()

app.listen(PORT , () => {
    console.log(`Server is runing on http://localhost:${PORT}`)
})