import express from "express"
import { authRouter } from "./Routes/auth.routes.js";
import cookieParser from "cookie-parser";
import {mongoDB} from "./model/mongoose.js"
const app = express()
const PORT = process.env.PORT;




app.use(express.static("public"))
app.use(express.urlencoded({extended:true}))
app.set("view engine", "ejs")
app.use(cookieParser())

 await mongoDB()

app.use(authRouter);
app.listen( PORT ,() =>{
console.log(` server running on address http://localhost:${PORT}`)
})

