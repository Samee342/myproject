import order from "../models/Order.js";
import crypto from "crypto";
import payment from "../utilis/payment.js";
import payments from "../models/Payment.js";
import { stat } from "fs";
import {
  ORDER_STATUS_CONFIRMED,
  ORDER_STATUS_PENDING,
} from "../constants/orderStatus.js";
import {
  PAYMENT_STATUS_COMPLETED,
  PAYMENT_STATUS_FAILED,
} from "../constants/paymentStatus.js";

const getorder = async () => {
  return await order
    .find()
    .populate("orderItems.product")
    .populate("user", ["name", "email", "phone", "address"]);
};
const getorderById = async (id) => {
  const oneorder = await order
    .findById(id)
    .populate("orderItems.product")
    .populate("payment")
    .populate("user", ["name", "email", "phone", "address"]);

  if (!oneorder) throw { message: "order not found" };

  return oneorder;
};

const getordersbyuser = async (query, userId) => {
  return await order
    .find({
      status: query?.status || ORDER_STATUS_PENDING,
      user: userId,
    })
    .sort({ createdAt: -1 })
    .populate("payment")
    .populate("orderItems.product")
    .populate("user", ["name", "email", "phone", "address"]);
};

const createorder = async (data, userid) => {
  const orderNumber = crypto.randomUUID();

  return await order.create({ ...data, user: userid, orderNumber });
};

const updateorder = async (id, data) => {
  return await order.findByIdAndUpdate(
    id,
    { status: data.status },
    { new: true },
  );
};

const deleteorder = async (id) => {
  return await order.findByIdAndDelete(id);
};

const orderpayment = async (id) => {
  const currentorder = await getorderById(id);
  const transactionId = crypto.randomUUID();

  const orderpayment = await payments.create({
    amount: currentorder.totalPrice,
    method: "Online",
    transactionId,
  });

  await order.findByIdAndUpdate(id, {
    payment: orderpayment._id,
  });

  return payment.payviakhalti({
    amount: currentorder.totalPrice,
    purchaseOrderId: currentorder._id,
    purchaseOrderName: currentorder.orderNumber,
    customer: currentorder.user,
  });
};

const orderPaymentViaStripe = async (id, userId) => {
  const currentorder = await getorderById(id);
  const transactionId = crypto.randomUUID();

  const orderpayment = await payments.create({
    amount: currentorder.totalPrice,
    method: "Card",
    transactionId,
  });

  await order.findByIdAndUpdate(id, {
    payment: orderpayment._id,
  });

  return payment.payViaStripe({
    amount: currentorder.totalPrice,
    orderId: id,
    orderName: currentorder.orderNumber,
    customer: currentorder.user,
  });
};

const confirmOrderPayment = async (id, status) => {
  const currentOrder = await getorderById(id);

  if (status.toLowerCase() != PAYMENT_STATUS_COMPLETED) {
    await payments.findByIdAndUpdate(currentOrder.payment._id, {
      status: PAYMENT_STATUS_FAILED,
    });
    throw {
      statusCode: 400,
      message: "payment failed",
    };
  }
  await payments.findByIdAndUpdate(currentOrder.payment._id, {
    status: PAYMENT_STATUS_COMPLETED,
  });

  return await order.findByIdAndUpdate(
    id,
    {
      status: ORDER_STATUS_CONFIRMED,
    },
    { new: true },
  );
};

const getOrdersOfMerchant = async (merchantId) => {
  // return await order
  //   .find({ user: userId })
  //   .populate("payment")
  //   .populate("orderItems.product")
  //   .populate("user", ["name", "email", "phone", "address"]);

  const orders = await order.aggregate([
    {
      $lookup: {
        from: "products",
        localField: "orderItems.product",
        foreignField: "_id",
        as: "orderItems",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $lookup: {
        from: "payments",
        localField: "payment",
        foreignField: "_id",
        as: "payment",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $unwind: "$payment",
    },
    {
      $project: {
        "user.name": 1,
        "user.email": 1,
        "user.phone": 1,
        "user:address": 1,
        orderNumber: 1,
        orderItems: 1,
        payment: 1,
        status: 1,
        totalPrice: 1,
        shippingAddress: 1,
        createdAt: 1,
      },
    },
  ]);

  return orders.map((order) => {
    const filteredItems = order.orderItems.filter(
      (item) => item.createdBy == merchantId,
    );
    return {
      ...order,
      orderItems: filteredItems,
    };
  });
};

const getTopSellingProducts = async () => {
  return await order.aggregate([
    {
      $unwind: "$orderItems",
    },
    {
      $group: {
        _id: "$orderItems.product",
        totalSold: {
          $sum: "$orderItems.quantity",
        },
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product",
      },
    },
    {
      $unwind: "$product",
    },
    {
      $project: {
        _id: 0,
        name: "$product.name",
        sold: "$totalSold",
      },
    },
    {
      $sort: {
        sold: -1,
      },
    },
    {
      $limit: 10,
    },
  ]);
};

const getOrderStatusCount = async () => {
  return await order.aggregate([
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: 1,
      },
    },
  ]);
};

export default {
  getorder,
  getorderById,
  getordersbyuser,
  createorder,
  updateorder,
  deleteorder,
  orderpayment,
  orderPaymentViaStripe,
  confirmOrderPayment,
  getOrdersOfMerchant,
  getTopSellingProducts,
  getOrderStatusCount,
};
