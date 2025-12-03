import orderService from "../services/orderService.js";

const getorder = (req, res) => {
  const order = orderService.getorder();
};

const createorder = async (req, res) => {
  const input = req.body;

  if (!input.orderItems || !input.orderItems.length) {
    res.status(400).send("order Iems are required");
  }

  try {
    const data = await orderService.createorder(req.body, req.user);
    res.json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const deleteorder = async (req, res) => {
  await orderService.deleteorder(req.params.id);
  res.status(200).send("order deleted successfully");
};

export default { getorder, createorder, deleteorder };
