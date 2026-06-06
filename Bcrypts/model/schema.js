import mongoose from "mongoose";


const schema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    password: { type: String, required: true },
  },

  {
    timestamps: true,
  },
);

export const Customers = mongoose.model("customer", schema);




