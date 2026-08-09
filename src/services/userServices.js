import { ADMIN, MERCHANT, USER } from "../constants/roles.js";
import User from "../models/User.js";
import { uploadImage } from "../utilis/files.js";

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

const updateuser = async (id, data, file, authuser) => {
  if (!authuser.roles.includes(ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access Denied",
    };
  }

  const updateData = {};

  if (data.name) {
    updateData.name = data.name;
  }

  if (data.phone) {
    updateData.phone = data.phone;
  }

  if (data.address) {
    updateData.address = {
      city: data.address.city,
      province: data.address.province,
    };
  }

  if (file) {
    const imageUrl = await uploadImage(file);
    updateData.profileImageURL = imageUrl;
  }

  const updatedUser = await User.findByIdAndUpdate(authuser._id, updateData, {
    new: true,
  });

  return updatedUser;
};
const updateuserRoles = async (id, data, authuser) => {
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
      roles: data.roles,
    },
    { new: true },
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
    { new: true },
  );

  return updatedUser;
};

export default {
  createuser,
  getuser,
  getuserById,
  updateuser,
  updateuserRoles,
  deleteuser,
  createMerchant,
};
