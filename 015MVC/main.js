
import express from "express";
import { serverRoute } from "./routes/server.router.js";
const app  = express()
const PORT = process.env.PORT || 3000;
app.use(express.urlencoded({extended:true}))
app.use(express.static('view'))

 
app.use(serverRoute);

app.listen(PORT , () =>{

console.log( `server running on address  http://localhost:${PORT} `);
 
})