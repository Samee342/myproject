import { ADMIN, MERCHANT, USER } from "../constants/roles.js";
import User from "../models/User.js";

const createuser = async (data) => {
  await User.create(data);
};

const getuser = async () => {
  return await User.find();
};

const getuserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw {
      statusCode: 404,
      message: "user not found",
    };
  }
  return user;
};

const updateuser = async (id, data, authuser) => {
  const user = await getuserById(id);

  if (user._id != authuser._id && !authuser.roles.includes(ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access Denied",
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    id,
    {
      name: data.name,
      phone: data.phone,
      address: data.address,
    },
    { new: true }
  );

  return updatedUser;
};
const deleteuser = async (id) => {
  return await User.findByIdAndDelete(id);
};

const createMerchant = async (userId) => {
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    {
      roles: [USER, MERCHANT],
    },
    { new: true }
  );

  return updatedUser;
};

export default {
  createuser,
  getuser,
  getuserById,
  updateuser,
  deleteuser,
  createMerchant,
};
