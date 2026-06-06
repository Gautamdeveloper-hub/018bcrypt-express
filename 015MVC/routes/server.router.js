import path from "path";
import { Router } from "express";
import { handlePost} from "../controller/handlepost.js";
import { handleGet } from "../model/serverGet.js";

const router = Router();

router.get("/about/:username", handleGet);

// router.get("/product/artical/:slug" , (req,res)=>{
//   res.send(`<h3> the product is ${req.query.slug} </h3>`)
// })      


router.post("/contact", handlePost);


export const serverRoute = router;
