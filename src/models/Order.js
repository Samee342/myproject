import mongoose from "mongoose";
import {
  ORDER_STATUS_CONFIRMED,
  ORDER_STATUS_DELIEVERED,
  ORDER_STATUS_PENDING,
  ORDER_STATUS_SHIPPED,
} from "../constants/orderStatus.js";

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: [true, "order number is required"],
  },
  user: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: [true, "userid is required"],
  },
  orderItems: [
    {
      product: {
        type: mongoose.Types.ObjectId,
        ref: "Product",
        required: [true, "productId is required"],
      },
      quantity: { type: Number, default: "1" },
    },
  ],

  status: {
    type: String,
    default: ORDER_STATUS_PENDING,
    enum: [
      ORDER_STATUS_PENDING,
      ORDER_STATUS_CONFIRMED,
      ORDER_STATUS_DELIEVERED,
      ORDER_STATUS_SHIPPED,
    ],
  },
  totalPrice: {
    type: Number,
    required: [true, "total price is required"],
  },
  shippingAddress: {
    city: {
      type: String,
      required: [true, "city is required"],
    },
    province: {
      type: String,
      required: [true, "province is required"],
    },
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    immutable: true,
  },
  payment: {
    type: mongoose.Types.ObjectId,
    ref: "payment",
  },
});

const order = mongoose.model("order", orderSchema);
export default order;
