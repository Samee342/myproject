import fs from "fs";
import product from "../models/Product.js";
import uploadfiles from "../utilis/files.js";
import promptGemini from "../utilis/gemini.js";
import { PRODUCT_DESCRIPTION_PROMPT } from "../constants/prompt.js";

const getproducts = async (query) => {
  const { brands, category, limit, offset, name, min, max, createdBy } = query;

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
  if (name) filters.name = { $regex: name, $options: "i" };

  if (createdBy) filters.createdBy = createdBy;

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
const postproducts = async (data, files, createdBy) => {
  //create product
  const promptMessage = PRODUCT_DESCRIPTION_PROMPT.replace("%s", data.name)
    .replace("%s", data.brand)
    .replace("%s", data.category);

  const aiDescription = await promptGemini(promptMessage);

  const uploadresult = await uploadfiles(files);

  const createdproduct = await product.create({
    ...data,
    imageurls: uploadresult.map((item) => item?.url),
    createdBy,
    description: data.description ?? aiDescription,
  });
  return createdproduct;
};

const updateproducts = async (id, data, files, userId) => {
  const existingproduct = await getproductsById(id);

  if (!existingproduct) {
    throw {
      statusCode: 404,
      message: "product not found",
    };
  }

  if (existingproduct.createdBy != userId) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }

  const updateddata = data;

  if (files.length > 0) {
    const uploadresult = await uploadfiles(files);
    updateddata.imageurls = uploadresult.map((item) => item?.url);
  }

  const updatedproduct = await product.findByIdAndUpdate(id, updateddata, {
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

  // if (product.createdBy != userId) {
  //   throw {
  //     statusCode: 403,
  //     message: "Access denied",
  //   };
  // }
  await product.findByIdAndDelete(id);
};
const getCount = async () => {
  return await product.countDocuments();
};

export default {
  getproducts,
  getCount,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
