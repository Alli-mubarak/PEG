import express from "express";
import cors from "cors";
const app = express(); //create an express app

app.use(express.json());
app.use(cors())
app.use((req, res, next)=>{
    const {method, ip, path, body } = req;
    console.log(method, path, ip );
    if(body){
        console.log(req.body);
    }
    
    next();
})

// routes import
import userRouter from './routes/user.route.js';
import postRouter from './routes/post.route.js'

// routes declaration
app.use("/api/v1/users", userRouter);
app.use("/api/v1/post", postRouter);

// example route: http://localhost:2656/api/v1/users/register
// example route: http://localhost:2656/api/v1/post/makepost

export default app;