
import mongoose from "mongoose";


export const mongoDB = async () =>{
  await mongoose.connect(process.env.URL)
  console.log("ConnectDB:")
}



