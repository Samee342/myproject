import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "product name is required"],
  },
  brand: {
    type: String,
    required: [true, "product brand is required"],
  },
  category: {
    type: String,
    required: [true, "product category is required"],
  },
  price: {
    type: Number,
    required: [true, "product price is required"],
    min: [0, "price must be positive number"],
  },
  imageurls: {
    type: [String],
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    immutable: true,
  },
  stock: {
    type: Number,
    default: 1,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "CreatedBy Id is required"],
  },
  description: String,
});

const model = mongoose.model("Product", productSchema);
export default model;
