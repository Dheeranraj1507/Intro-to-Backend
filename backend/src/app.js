import express from "express";

const app = express();   // created an express app
app.use(express.json())

//routes imports
import userRouter from "./routes/user.routes.js"

//routes declaration 
app.use("/api/v1/users",userRouter)

export default app;