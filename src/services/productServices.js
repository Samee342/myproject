import fs from "fs";
import product from "../models/Product.js";

const rawdata = fs.readFileSync("./src/data/product.json", "utf-8");
const products = JSON.parse(rawdata);

const getproducts = async (query) => {
  const products = await product.find();
  return products;
};

const getproductsById = async (id) => {
  const productone = await product.findById(id);
  return productone;
};
const postproducts = async (data) => {
  //create product
  const createdproduct = await product.create(data);
  return createdproduct;
};

const updateproducts = async (id, data) => {
  const updatedproduct = await product.findByIdAndUpdate(id, data, {
    new: true,
  });
  return updatedproduct;
};
const deleteproducts = async (id) => {
  await product.findByIdAndDelete(id);
};

export default {
  getproducts,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
