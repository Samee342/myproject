import order from "../models/Order.js";

const getorder = async () => {
  return await order
    .find()
    .populate("orderItems.product")
    .populate("user", ["name", "email", "phone", "address"]);
};

const createorder = async (data, userid) => {
  const ordernumber = crypto.randomUUID();

  return await order.create({ ...data, user: userid, ordernumber });
};

const deleteorder = async (id) => {
  await order.findByIdAndDelete(id);
};

export default { getorder, createorder, deleteorder };
