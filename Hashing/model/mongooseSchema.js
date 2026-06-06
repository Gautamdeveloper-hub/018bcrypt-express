import mongoose from "mongoose";
import { type } from "node:os";

const newSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, required: true },
  password: { type: String, required: true }
});


export const users = mongoose.model("user",newSchema)
