import { Router } from "express";
import * as authController from "../controller/auth.controller.js"

const router = Router()

router.get("/" , authController.getHome)
router.route("/login").get(authController.getLogin).post(authController.postLogin)

router.use( (req, res) =>{
  res.status(404).send("404 page is not found")
})


export const serverRouter = router