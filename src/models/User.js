import mongoose from "mongoose";
import { ADMIN, MERCHANT, USER } from "../constants/roles.js";

const UserSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required"],
  },
  email: {
    type: String,
    trim: true,
    required: [true, "Email is required"],
    validate: {
      validator: (value) => {
        const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        return emailRegex.test(value);
      },
      message: "invalid email address",
    },
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minLength: [6, "password length must be greater than 6 "],
  },
  roles: {
    type: [String],
    default: [USER],
    enum: [USER, ADMIN, MERCHANT],
  },
  address: {
    city: {
      type: String,
      required: [true, "city is required"],
    },
    province: {
      type: String,
      required: [true, "province is required"],
    },
  },
  phone: {
    type: Number,
    required: [true, "phone no is required"],
    unique: true,
  },
  profileImageURL: {
    type: String,
  },
  CreatedAt: {
    type: Date,
    default: Date.now(),
    immutable: true,
  },
});

const model = mongoose.model("User", UserSchema);
export default model;
