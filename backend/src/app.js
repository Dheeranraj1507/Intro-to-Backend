import express from "express";

const app = express();   // created an express app
app.use(express.json())

//routes imports
import userRouter from "./routes/user.routes.js"
import postRouter from "./routes/post.routes.js"

//routes declaration 
app.use("/api/v1/users",userRouter)
app.use("/api/v1/posts",postRouter)

export default app;