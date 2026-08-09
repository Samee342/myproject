import productServices from "../services/productServices.js";

const getproducts = async (req, res) => {
  const products = await productServices.getproducts(req.query);
  res.status(200).json(products);
};
const getCount = async (req, res) => {
  const count = await productServices.getCount();
  res.status(200).json(count);
};
const getproductsById = async (req, res) => {
  const id = req.params.id;
  const product = await productServices.getproductsById(id);
  res.json(product);
};

const postproducts = async (req, res) => {
  try {
    const data = await productServices.postproducts(
      req.body,
      req.files,
      req.user._id,
    );
    res.json(data);
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Something went wrong" });
  }
};

const updateproducts = async (req, res) => {
  const id = req.params.id;
  try {
    const updateddata = await productServices.updateproducts(
      id,
      req.body,
      req.files,
      req.user._id,
    );
    res.status(201).json(updateddata);
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Something went wrong" });
  }
};

const deleteproducts = async (req, res) => {
  const id = req.params.id;
  await productServices.deleteproducts(id, req.user._id);
  res.json({ message: "Product deleted successfully", id });
};
export default {
  getproducts,
  getCount,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
