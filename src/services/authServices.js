import User from "../models/User.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import ResetPassword from "../models/resetPassword.js";
import sendEmail from "../utilis/email.js";
import config from "../config/config.js";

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
    profileImageURL: user?.profileImageURL,
  };
};

const register = async (data) => {
  const user = await User.findOne({ email: data.email });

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

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) throw { message: "user not found" };

  const token = crypto.randomUUID();
  await ResetPassword.create({
    userId: user._id,
    token,
  });

  await sendEmail(email, {
    subject: "Reset password link",
    body: `<h1>please click the link to reset your password</h1><a 
    href="${config.appUrl}/reset-password?token=${token}&userId=${userId}"
    
    >Reset password</a>`,
  });

  return { message: "Reset Password link send successfully" };
};

const resetPassword = async (userId, token, newPassword) => {
  const data = ResetPassword.findOne({
    expiresAt: { $gt: Date.now() },
    userId,
  }).sort({ expiresAt: -1 });

  if (!data || data.token !== token) {
    throw {
      statusCode: 400,
      message: "invalid or expired token",
    };
  }

  if (data.isUsed) {
    throw { statusCode: 400, message: "Token has been already used" };
  }

  const hashedpassword = bcrypt.hashSync(newPassword);
  await User.findByIdAndUpdate(userId, {
    password: hashedpassword,
  });

  await ResetPassword.findByIdAndUpdate(data._id, {
    isUsed: true,
  });

  return { message: "Password reset Successfully" };
};

export default { register, login, forgotPassword, resetPassword };
