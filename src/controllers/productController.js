import productServices from "../services/productServices.js";
const getproducts = (req, res) => {
  const products = productServices.getproducts(req.query);
  res.status(200).json(products);
};
const getproductsById = (req, res) => {
  const id = req.params.id;
  const product = productServices.getproductsById(id);
  res.json(product);
};

const postproducts = (req, res) => {
  productServices.postproducts(req.body);
  res.send("product created successfully");
};

const updateproducts = (req, res) => {
  res.send("updated products");
};

const deleteproducts = (req, res) => {
  res.send("Delete product products");
};
export default {
  getproducts,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
