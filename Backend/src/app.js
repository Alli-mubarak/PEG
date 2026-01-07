import express from "express";
const app = express(); //create an express app

app.use(express.json());

// routes import
import userRouter from './routes/user.route.js';
// immport postRouter from './routes/post.route.js'

// routes declaration
app.use("/api/v1/users", userRouter);
// app.use("/api/v1/post", postRouter);

// example route: http://localhost:2656/api/v1/users/register

export default app;