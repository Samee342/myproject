import User from "../models/User.js";
import bcrypt from "bcryptjs";

const login = async (input) => {
  const user = await User.findOne({ email: input.email });
  if (!user) {
    throw { statuscode: 400, message: "user not found" };
  }

  const matchedpassword = bcrypt.compareSync(input.password, user.password);
  if (!matchedpassword)
    throw { statuscode: 400, message: "Incorrect email or password" };
  return {
    _id: user._id,
    name: user.name,
    address: user.address,
    email: user.email,
    phone: user.phone,
    roles: user.roles,
  };
};

const register = async (data) => {
  const user = await User.findOne({ email: input.email });

  if (user) {
    throw { statuscode: 400, message: "user already exist" };
  }
  const hashedpassword = bcrypt.hashSync(data.password);

  const registereduser = await User.create({
    name: data.name,
    address: data.address,
    email: data.email,
    password: hashedpassword,
    phone: data.phone,
  });

  return {
    _id: registereduser._id,
    name: registereduser.name,
    address: registereduser.address,
    email: registereduser.email,
    phone: registereduser.phone,
    roles: registereduser.roles,
  };
};

export default { register, login };
