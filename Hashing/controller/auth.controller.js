
import {users} from "../model/mongooseSchema.js"
import bcrypt from "bcryptjs"

export const getHome = (req,res) =>{
  const isLoggedIn = req.cookies.isLoggedIn;
  res.render("home", { isLoggedIn });
}

export const getLogin = (req,res) =>{
  res.cookie("isLoggedIn" , true)
  res.render("auth/login")
}

export const postLogin =  async(req, res) => {

  const {name,email,password} = req.body;
  const passwordHashing = await hashPassword(password)
  await users.create({name, email, password:passwordHashing });
  // console.log(email, password);
  res.redirect("/");

};


const hashPassword = async (password) =>{
  return await bcrypt.hash( password, 12)
}


// const comparePassword = async (password,hash) =>{
//   return await bcrypt.compare(password)
// }


