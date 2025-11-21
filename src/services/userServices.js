import User from "../models/User.js";

const createuser = async (data) => {
  await User.create(data);
};

const getuser = async () => {
  return await User.find();
};

const getuserById = async (id) => {
  return await User.findById(id);
};

const updateuser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data);
};
const deleteuser = async (id) => {
  return await User.findByIdAndDelete(id);
};

export default { createuser, getuser, getuserById, updateuser, deleteuser };
