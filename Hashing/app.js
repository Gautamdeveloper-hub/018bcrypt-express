import cookieParser from "cookie-parser";
import { serverRouter } from "./routes/auth.route.js";
import express from "express"
const app = express()
const PORT = process.env.PORT;
import { connectDB } from "./model/mongoose.js";

app.use(express.static("public"))
app.use(express.urlencoded({extended:true}))
app.set("view engine" , "ejs")
app.use(cookieParser())

app.use(serverRouter);
await connectDB()



app.listen(PORT, ()=>{
  console.log(` server running on address http://localhost:${PORT}`)
})