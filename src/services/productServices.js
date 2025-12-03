import fs from "fs";
import product from "../models/Product.js";

const rawdata = fs.readFileSync("./src/data/product.json", "utf-8");
const products = JSON.parse(rawdata);

const getproducts = async (query) => {
  const { brands, category, limit, offset, name, min } = query;

  const sort = JSON.parse(query.sort || "{}");
  const filters = {};

  if (brands) {
    const branditems = brands.split(",");
    filters.brand = { $in: branditems };
  }
  if (category) {
    filters.category = category;
  }
  if (min) filters.price = { $gte: min };
  if (max) filters.price = { ...filters.price, $lte: max };
  if (name) filters.name = { $regex: name, $option: "i" };

  const products = await product
    .find(filters)
    .sort(sort)
    .limit(limit)
    .skip(offset);
  return products;
};

const getproductsById = async (id) => {
  const productone = await product.findById(id);
  return productone;
};
const postproducts = async (data, createdBy) => {
  //create product
  const createdproduct = await product.create({ ...data, createdBy });
  return createdproduct;
};

const updateproducts = async (id, data, userId) => {
  const product = await getproductsById(id);

  if (!product) {
    throw {
      statusCode: 404,
      message: "product not found",
    };
  }

  if (product.createdBy != userId) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }
  const updatedproduct = await product.findByIdAndUpdate(id, data, {
    new: true,
  });
  return updatedproduct;
};
const deleteproducts = async (id, userId) => {
  if (!product) {
    throw {
      statusCode: 404,
      message: "product not found",
    };
  }

  if (product.createdBy != userId) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }
  await product.findByIdAndDelete(id);
};

export default {
  getproducts,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
