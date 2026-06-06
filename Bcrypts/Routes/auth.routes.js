import { Router } from "express";
import * as authController from "../controller/auth.controller.js"
const router = Router();

router.get("/",authController.getHome)
router.route("/login").get(authController.getLogin).post(authController.postLogin);

export const authRouter = router;









