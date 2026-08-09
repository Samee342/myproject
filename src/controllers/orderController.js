import orderService from "../services/orderService.js";

const getorder = async (req, res) => {
  try {
    const data = await orderService.getorder();
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const getorderById = async (req, res) => {
  try {
    const data = await orderService.getorderById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message || error);
  }
};

const getorderbyuser = async (req, res) => {
  try {
    const data = await orderService.getordersbyuser(req.query, req.user._id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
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

const updateorder = async (req, res) => {
  try {
    const data = await orderService.updateorder(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const deleteorder = async (req, res) => {
  await orderService.deleteorder(req.params.id);
  res.status(200).send("order deleted successfully");
};

const orderpayment = async (req, res) => {
  try {
    const data = await orderService.orderpayment(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const orderPaymentViaStripe = async (req, res) => {
  try {
    const data = await orderService.orderPaymentViaStripe(
      req.params.id,
      req.user,
    );
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const confirmOrderPayment = async (req, res) => {
  try {
    const data = await orderService.confirmOrderPayment(
      req.params.id,
      req.body.status,
    );
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const getOrdersOfMerchant = async (req, res) => {
  try {
    const data = await orderService.getOrdersOfMerchant(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const topSellingProducts = async (req, res) => {
  try {
    const data = await orderService.getTopSellingProducts();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getOrderStatusCount = async (req, res) => {
  try {
    const data = await orderService.getOrderStatusCount();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  getorder,
  getorderById,
  getorderbyuser,
  createorder,
  deleteorder,
  updateorder,
  orderpayment,
  orderPaymentViaStripe,
  confirmOrderPayment,
  getOrdersOfMerchant,
  topSellingProducts,
  getOrderStatusCount,
};
