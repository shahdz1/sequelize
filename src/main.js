import { PORT } from "./config.js";
import { connectToDb } from "./DB/connection.db.js";
import express from "express";
import "./DB/models/index.js";
import { globalErrorHandler } from "./Middleware/error.middleware.js";
import { commentController, postController, userController } from "./Modules/index.js";


const app = express()
app.use(express.json())

//// routs /////
app.use("/user", userController)
app.use("/post", postController)
app.use("/comment", commentController)

///// globalErrorHandler /////
app.use(globalErrorHandler)

///// DB /////
connectToDb(app, PORT)
