import { Customers } from "../model/schema.js";
import bcrypt from "bcryptjs";


export const getHome = (req, res) => {
  const isLoggedIn = req.cookies.isLoggedIn;

  res.render("home", { isLoggedIn });
};

export const getLogin = (req, res) => {
  res.render("auth/login");
};

export const postLogin =  async (req, res) => {

     const { email, password} = req.body;
     const hashPassword = await passwordHash(password);
     console.log(password, email);
     await Customers.create({ email, password: hashPassword });
     res.cookie("isLoggedIn", true);
     res.redirect("/");
 

};


const passwordHash = async(password)=>{
  return await bcrypt.hash(password,10 )
}


